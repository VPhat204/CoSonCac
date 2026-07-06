import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { catalogService } from '../services/catalog.service';

export function useCostumeCategory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [costumes, setCostumes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('categoryId') || '');
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [sortBy, setSortBy] = useState('popular');
  const [loading, setLoading] = useState(true);

  // States for pagination of filter options
  const [visibleRolesCount, setVisibleRolesCount] = useState(5);
  const [visibleMaterialsCount, setVisibleMaterialsCount] = useState(5);

  // State for rating filter
  const [selectedRating, setSelectedRating] = useState(0);

  // States for pagination of products
  const [currentPage, setCurrentPage] = useState(1);
  const PRODUCTS_PER_PAGE = 6;

  // Load categories
  useEffect(() => {
    async function loadCategories() {
      try {
        const catData = await catalogService.getCategories();
        setCategories(catData);
      } catch (err) {
        console.error('Không thể lấy danh mục:', err.message);
      }
    }
    loadCategories();
  }, []);

  // Sync state with searchParams
  useEffect(() => {
    setSelectedCategory(searchParams.get('categoryId') || '');
  }, [searchParams]);

  // Fetch products
  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const categoryId = selectedCategory || '';
        const searchKeyword = searchParams.get('search') || '';
        const prodData = await catalogService.getProducts(categoryId, sortBy, searchKeyword);
        setCostumes(prodData);
      } catch (err) {
        console.error('Không thể lấy sản phẩm:', err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [selectedCategory, sortBy, searchParams]);

  // Reset page to 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedRoles, selectedMaterials, selectedRating, sortBy]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    const newParams = {};
    if (catId) {
      newParams.categoryId = catId;
    }
    const searchVal = searchParams.get('search');
    if (searchVal) {
      newParams.search = searchVal;
    }
    setSearchParams(newParams);
  };

  const handleRoleChange = (role) => {
    setSelectedRoles(prev => 
      prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
    );
  };

  return {
    searchParams,
    setSearchParams,
    costumes,
    setCostumes,
    categories,
    selectedCategory,
    selectedRoles,
    setSelectedRoles,
    selectedMaterials,
    setSelectedMaterials,
    sortBy,
    setSortBy,
    loading,
    visibleRolesCount,
    setVisibleRolesCount,
    visibleMaterialsCount,
    setVisibleMaterialsCount,
    selectedRating,
    setSelectedRating,
    currentPage,
    setCurrentPage,
    PRODUCTS_PER_PAGE,
    handleCategoryChange,
    handleRoleChange
  };
}
