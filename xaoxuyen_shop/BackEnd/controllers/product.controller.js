const db = require('../config/db');
const fs = require('fs');
const path = require('path');

// Helper to save Base64 product image to filesystem
function saveBase64Image(base64Str, prefix = 'product') {
  if (!base64Str || !base64Str.startsWith('data:image')) {
    return base64Str; // Return unchanged if already URL
  }
  
  try {
    const matches = base64Str.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return base64Str;
    }
    
    const ext = matches[1].split('/')[1] || 'jpg';
    const dataBuffer = Buffer.from(matches[2], 'base64');
    
    const dir = path.join(__dirname, '../uploads/products');
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    const filename = `${prefix}-${Date.now()}.${ext}`;
    const filepath = path.join(dir, filename);
    fs.writeFileSync(filepath, dataBuffer);
    
    // Save as relative URL to be resolved by the front-end (prepending http://localhost:5000/uploads/)
    return `products/${filename}`;
  } catch (error) {
    console.error('Lỗi lưu ảnh Base64 sản phẩm:', error);
    return base64Str;
  }
}

// Lấy danh sách danh mục
exports.getCategories = async (req, res) => {
  try {
    const [categories] = await db.query('SELECT * FROM categories ORDER BY name ASC');
    res.status(200).json(categories);
  } catch (error) {
    console.error('Lỗi lấy danh mục:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi lấy danh sách danh mục!' });
  }
};

// Lấy danh sách tất cả sản phẩm (Có bộ lọc & sắp xếp)
exports.getAllProducts = async (req, res) => {
  const { categoryId, keyword, sortBy, status } = req.query;

  try {
    let query = `
      SELECT p.*, c.name as category_name, pi.image_url as main_image,
             COALESCE((SELECT SUM(stock) FROM product_variants WHERE product_id = p.id), 0) as total_stock
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.is_main = 1
      WHERE 1=1
    `;
    const params = [];

    // Lọc theo trạng thái (Mặc định chỉ lấy active nếu không có vai trò đặc biệt)
    if (status && status !== 'all') {
      query += ' AND p.status = ?';
      params.push(status);
    } else if (!status) {
      query += " AND p.status = 'active'";
    }

    // Lọc theo danh mục
    if (categoryId) {
      query += ' AND p.category_id = ?';
      params.push(categoryId);
    }

    // Lọc theo từ khóa tìm kiếm
    if (keyword) {
      query += ' AND (p.name LIKE ? OR p.description LIKE ?)';
      params.push(`%${keyword}%`, `%${keyword}%`);
    }

    // Sắp xếp
    if (sortBy === 'price-asc') {
      query += ' ORDER BY p.price ASC';
    } else if (sortBy === 'price-desc') {
      query += ' ORDER BY p.price DESC';
    } else if (sortBy === 'newest') {
      query += ' ORDER BY p.created_at DESC';
    } else {
      query += ' ORDER BY p.sold DESC, p.rating DESC'; // Mặc định phổ biến nhất
    }

    const [products] = await db.query(query, params);
    res.status(200).json(products);
  } catch (error) {
    console.error('Lỗi lấy danh sách sản phẩm:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi lấy danh sách sản phẩm!' });
  }
};

// Lấy chi tiết một sản phẩm theo slug
exports.getProductBySlug = async (req, res) => {
  const { slug } = req.params;

  try {
    // 1. Lấy thông tin chung sản phẩm
    const [products] = await db.query(
      `SELECT p.*, c.name as category_name 
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.slug = ?`,
      [slug]
    );

    if (products.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy bảo vật yêu cầu!' });
    }

    const product = products[0];

    // 2. Lấy danh sách hình ảnh sản phẩm
    const [images] = await db.query(
      'SELECT id, image_url, is_main FROM product_images WHERE product_id = ? ORDER BY is_main DESC',
      [product.id]
    );

    // 3. Lấy danh sách các biến thể (Kích thước & màu sắc) kèm số lượng trong kho
    const [variants] = await db.query(
      `SELECT pv.id, pv.stock, col.name as color_name, sz.name as size_name 
       FROM product_variants pv
       LEFT JOIN colors col ON pv.color_id = col.id
       LEFT JOIN sizes sz ON pv.size_id = sz.id
       WHERE pv.product_id = ?`,
      [product.id]
    );

    res.status(200).json({
      ...product,
      images,
      variants
    });
  } catch (error) {
    console.error('Lỗi lấy chi tiết sản phẩm:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi lấy chi tiết sản phẩm!' });
  }
};

// Thêm sản phẩm mới (Admin)
exports.createProduct = async (req, res) => {
  const { 
    name, slug, categoryId, price, oldPrice, description, 
    fullDescription, material, roleInfo, craftsmanship, care, 
    estimatedTime, images, variants 
  } = req.body;

  if (!name || !slug || !categoryId || !price) {
    return res.status(400).json({ message: 'Vui lòng điền đầy đủ Tên, Đường dẫn tĩnh, Danh mục và Giá bán!' });
  }

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    // 1. Kiểm tra slug duy nhất
    const [existing] = await connection.query('SELECT id FROM products WHERE slug = ?', [slug]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'Đường dẫn tĩnh (Slug) này đã tồn tại!' });
    }

    // 2. Thêm thông tin sản phẩm
    const [productResult] = await connection.query(
      `INSERT INTO products (
        name, slug, category_id, price, old_price, description, 
        full_description, material, role_info, craftsmanship, care, estimated_time
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name, slug, categoryId, price, oldPrice || null, description || null,
        fullDescription || null, material || null, roleInfo || null, 
        craftsmanship || null, care || null, estimatedTime || null
      ]
    );

    const productId = productResult.insertId;

    // 3. Thêm danh sách hình ảnh (Nếu có)
    if (images && images.length > 0) {
      for (const img of images) {
        const processedUrl = saveBase64Image(img.imageUrl);
        await connection.query(
          'INSERT INTO product_images (product_id, image_url, is_main) VALUES (?, ?, ?)',
          [productId, processedUrl, img.isMain ? 1 : 0]
        );
      }
    }

    // 4. Thêm biến thể kích thước / màu sắc (Nếu có)
    if (variants && variants.length > 0) {
      for (const variant of variants) {
        await connection.query(
          'INSERT INTO product_variants (product_id, color_id, size_id, stock) VALUES (?, ?, ?, ?)',
          [productId, variant.colorId, variant.sizeId, variant.stock || 0]
        );
      }
    }

    await connection.commit();
    res.status(201).json({ message: 'Thêm sản phẩm nghệ thuật mới thành công!', productId });
  } catch (error) {
    await connection.rollback();
    console.error('Lỗi thêm sản phẩm:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi tạo sản phẩm mới!' });
  } finally {
    connection.release();
  }
};

// Cập nhật thông tin sản phẩm (Admin)
exports.updateProduct = async (req, res) => {
  const { id } = req.params;
  const { 
    name, slug, categoryId, price, oldPrice, status, description, 
    fullDescription, material, roleInfo, craftsmanship, care, estimatedTime, images 
  } = req.body;

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const [result] = await connection.query(
      `UPDATE products 
       SET name = COALESCE(?, name), 
           slug = COALESCE(?, slug), 
           category_id = COALESCE(?, category_id), 
           price = COALESCE(?, price), 
           old_price = COALESCE(?, old_price), 
           status = COALESCE(?, status), 
           description = COALESCE(?, description), 
           full_description = COALESCE(?, full_description), 
           material = COALESCE(?, material), 
           role_info = COALESCE(?, role_info), 
           craftsmanship = COALESCE(?, craftsmanship), 
           care = COALESCE(?, care), 
           estimated_time = COALESCE(?, estimated_time) 
       WHERE id = ?`,
      [
        name, slug, categoryId, price, oldPrice, status, description,
        fullDescription, material, roleInfo, craftsmanship, care, estimatedTime, id
      ]
    );

    if (result.affectedRows === 0) {
      await connection.rollback();
      return res.status(404).json({ message: 'Không tìm thấy sản phẩm cần cập nhật!' });
    }

    // Update images if provided in request body
    if (images && Array.isArray(images)) {
      // Delete old product images
      await connection.query('DELETE FROM product_images WHERE product_id = ?', [id]);
      // Insert new product images
      for (const img of images) {
        const imageUrlStr = img.imageUrl || img.image_url;
        if (imageUrlStr) {
          const processedUrl = saveBase64Image(imageUrlStr);
          await connection.query(
            'INSERT INTO product_images (product_id, image_url, is_main) VALUES (?, ?, ?)',
            [id, processedUrl, (img.isMain || img.is_main) ? 1 : 0]
          );
        }
      }
    }

    await connection.commit();
    res.status(200).json({ message: 'Cập nhật thông tin bảo vật thành công!' });
  } catch (error) {
    await connection.rollback();
    console.error('Lỗi cập nhật sản phẩm:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi cập nhật sản phẩm!' });
  } finally {
    connection.release();
  }
};

// Lấy chi tiết một sản phẩm theo ID (Admin & Customer)
exports.getProductById = async (req, res) => {
  const { id } = req.params;

  try {
    // 1. Lấy thông tin chung sản phẩm
    const [products] = await db.query(
      `SELECT p.*, c.name as category_name 
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = ?`,
      [id]
    );

    if (products.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy bảo vật yêu cầu!' });
    }

    const product = products[0];

    // 2. Lấy danh sách hình ảnh sản phẩm
    const [images] = await db.query(
      'SELECT id, image_url, is_main FROM product_images WHERE product_id = ? ORDER BY is_main DESC',
      [product.id]
    );

    // 3. Lấy danh sách các biến thể (Kích thước & màu sắc) kèm số lượng trong kho
    const [variants] = await db.query(
      `SELECT pv.id, pv.stock, col.name as color_name, sz.name as size_name 
       FROM product_variants pv
       LEFT JOIN colors col ON pv.color_id = col.id
       LEFT JOIN sizes sz ON pv.size_id = sz.id
       WHERE pv.product_id = ?`,
      [product.id]
    );

    // 4. Lấy số lượng đánh giá của sản phẩm này
    const [reviewCountResult] = await db.query(
      'SELECT COUNT(*) as total_reviews FROM product_reviews WHERE product_id = ?',
      [product.id]
    );
    const reviewCount = reviewCountResult[0].total_reviews || 0;

    res.status(200).json({
      ...product,
      images,
      variants,
      reviewCount
    });
  } catch (error) {
    console.error('Lỗi lấy chi tiết sản phẩm theo ID:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi lấy chi tiết sản phẩm!' });
  }
};

// Lấy danh sách đánh giá sản phẩm (Public)
exports.getProductReviews = async (req, res) => {
  const { id } = req.params;
  try {
    const [reviews] = await db.query(
      `SELECT pr.*, u.full_name as user_name 
       FROM product_reviews pr
       LEFT JOIN users u ON pr.user_id = u.id
       WHERE pr.product_id = ?
       ORDER BY pr.created_at DESC`,
      [id]
    );
    res.status(200).json(reviews);
  } catch (error) {
    console.error('Lỗi lấy đánh giá sản phẩm:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi truy vấn danh sách đánh giá!' });
  }
};

// Gửi đánh giá sản phẩm (Customer)
exports.createProductReview = async (req, res) => {
  const { id } = req.params;
  const { rating, comment } = req.body;
  const userId = req.user.id;

  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Vui lòng cung cấp số sao đánh giá hợp lệ (1-5 sao)!' });
  }

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    // 1. Kiểm tra xem người dùng đã đánh giá sản phẩm này chưa
    const [existing] = await connection.query(
      'SELECT id FROM product_reviews WHERE product_id = ? AND user_id = ?',
      [id, userId]
    );

    if (existing.length > 0) {
      // Cập nhật đánh giá cũ
      await connection.query(
        'UPDATE product_reviews SET rating = ?, comment = ?, created_at = CURRENT_TIMESTAMP WHERE product_id = ? AND user_id = ?',
        [rating, comment || null, id, userId]
      );
    } else {
      // Thêm đánh giá mới
      await connection.query(
        'INSERT INTO product_reviews (product_id, user_id, rating, comment) VALUES (?, ?, ?, ?)',
        [id, userId, rating, comment || null]
      );
    }

    // 2. Tính lại trung bình cộng số sao cho sản phẩm này
    const [avgResult] = await connection.query(
      'SELECT AVG(rating) as avg_rating FROM product_reviews WHERE product_id = ?',
      [id]
    );

    const newRating = parseFloat(avgResult[0].avg_rating || rating).toFixed(1);

    // 3. Cập nhật cột rating trong bảng products
    await connection.query(
      'UPDATE products SET rating = ? WHERE id = ?',
      [newRating, id]
    );

    await connection.commit();
    res.status(201).json({ message: 'Gửi đánh giá thành công!', rating: newRating });
  } catch (error) {
    await connection.rollback();
    console.error('Lỗi khi gửi đánh giá:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi gửi đánh giá!' });
  } finally {
    connection.release();
  }
};

// Xóa sản phẩm (Admin)
exports.deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query('DELETE FROM products WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Không tìm thấy sản phẩm cần xóa!' });
    }

    res.status(200).json({ message: 'Xóa sản phẩm thành công!' });
  } catch (error) {
    console.error('Lỗi xóa sản phẩm:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi thực hiện xóa sản phẩm!' });
  }
};
