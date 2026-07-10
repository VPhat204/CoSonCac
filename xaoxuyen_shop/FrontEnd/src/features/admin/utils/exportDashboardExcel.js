import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

/**
 * Export Dashboard statistics and recent orders to a styled Excel (.xlsx) file.
 *
 * @param {Object} stats - Dashboard statistics object
 * @param {Array} orders - Array of recent orders
 * @param {string} [filename] - Optional custom base filename (without extension)
 */
export async function exportDashboardToExcel(stats, orders, filename) {
  try {
    const workbook = new ExcelJS.Workbook();
    workbook.creator = 'Hồn Việt Phục Trang';
    workbook.lastModifiedBy = 'Nghệ nhân Quản trị';
    workbook.created = new Date();
    
    // Sheet 1: Tổng quan
    const sheet1 = workbook.addWorksheet('Tổng Quan Hoạt Động', {
      views: [{ showGridLines: true }]
    });
    
    // Title
    sheet1.mergeCells('A1:C1');
    const titleCell = sheet1.getCell('A1');
    titleCell.value = stats.dateRangeText 
      ? `BÁO CÁO HOẠT ĐỘNG KINH DOANH (${stats.dateRangeText.toUpperCase()})` 
      : 'BÁO CÁO HOẠT ĐỘNG KINH DOANH';
    titleCell.font = { name: 'Calibri', size: 16, bold: true, color: { argb: 'FFFFFFFF' } };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
    titleCell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF800000' } // Maroon
    };
    sheet1.getRow(1).height = 40;
    
    sheet1.getCell('A2').value = `Ngày xuất: ${new Date().toLocaleString('vi-VN')}`;
    sheet1.getCell('A2').font = { italic: true };
    
    // KPI Table Headers
    sheet1.getCell('A4').value = 'Chỉ số';
    sheet1.getCell('B4').value = 'Giá trị';
    sheet1.getCell('C4').value = 'Đơn vị';
    
    const kpiHeaderRange = ['A4', 'B4', 'C4'];
    kpiHeaderRange.forEach(cellRef => {
      const cell = sheet1.getCell(cellRef);
      cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFB22222' } // Firebrick Red
      };
      cell.alignment = { horizontal: 'center' };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' }
      };
    });
    
    // KPI Data
    const kpis = [
      ['Doanh thu tổng', stats.totalRevenue || 0, 'VNĐ'],
      ['Tổng sản phẩm', stats.totalProducts || 0, 'Sản phẩm'],
      ['Khách hàng', stats.totalArtists || 0, 'Khách hàng'],
      ['Danh mục di sản', stats.totalCategories || 0, 'Danh mục']
    ];
    
    kpis.forEach((kpi, idx) => {
      const rowNum = 5 + idx;
      sheet1.getCell(`A${rowNum}`).value = kpi[0];
      sheet1.getCell(`B${rowNum}`).value = kpi[1];
      sheet1.getCell(`C${rowNum}`).value = kpi[2];
      
      sheet1.getCell(`B${rowNum}`).numberFormat = '#,##0';
      
      ['A', 'B', 'C'].forEach(col => {
        const cell = sheet1.getCell(`${col}${rowNum}`);
        cell.border = {
          top: { style: 'thin', color: { argb: 'FFD3D3D3' } },
          left: { style: 'thin', color: { argb: 'FFD3D3D3' } },
          bottom: { style: 'thin', color: { argb: 'FFD3D3D3' } },
          right: { style: 'thin', color: { argb: 'FFD3D3D3' } }
        };
        if (col === 'B') {
          cell.alignment = { horizontal: 'right' };
        } else if (col === 'C') {
          cell.alignment = { horizontal: 'center' };
        }
      });
    });
    
    // Daily/Monthly revenue Table
    const isYearly = stats.dateRangeText && stats.dateRangeText.startsWith('Năm');
    sheet1.getCell('A10').value = isYearly ? 'DOANH THU THEO THÁNG' : 'DOANH THU THEO NGÀY';
    sheet1.getCell('A10').font = { bold: true, size: 12, color: { argb: 'FF800000' } };
    
    sheet1.getCell('A11').value = isYearly ? 'Kỳ báo cáo' : 'Ngày';
    sheet1.getCell('B11').value = isYearly ? 'Tháng' : 'Thứ';
    sheet1.getCell('C11').value = 'Doanh thu (VNĐ)';
    
    ['A11', 'B11', 'C11'].forEach(cellRef => {
      const cell = sheet1.getCell(cellRef);
      cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFB22222' }
      };
      cell.alignment = { horizontal: 'center' };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' }
      };
    });
    
    (stats.chartData || []).forEach((dayData, idx) => {
      const rowNum = 12 + idx;
      sheet1.getCell(`A${rowNum}`).value = dayData.date;
      sheet1.getCell(`B${rowNum}`).value = dayData.day;
      sheet1.getCell(`C${rowNum}`).value = dayData.value;
      sheet1.getCell(`C${rowNum}`).numberFormat = '#,##0';
      
      ['A', 'B', 'C'].forEach(col => {
        const cell = sheet1.getCell(`${col}${rowNum}`);
        cell.border = {
          top: { style: 'thin', color: { argb: 'FFD3D3D3' } },
          left: { style: 'thin', color: { argb: 'FFD3D3D3' } },
          bottom: { style: 'thin', color: { argb: 'FFD3D3D3' } },
          right: { style: 'thin', color: { argb: 'FFD3D3D3' } }
        };
        if (col === 'C') {
          cell.alignment = { horizontal: 'right' };
        } else {
          cell.alignment = { horizontal: 'center' };
        }
      });
    });
    
    // Auto-fit column widths for Sheet 1
    sheet1.columns.forEach(column => {
      let maxLen = 0;
      column.eachCell({ includeEmpty: true }, cell => {
        const value = cell.value ? cell.value.toString() : '';
        maxLen = Math.max(maxLen, value.length);
      });
      column.width = Math.max(maxLen + 4, 15);
    });
    
    // Sheet 2: Danh sách đơn hàng
    const sheet2 = workbook.addWorksheet('Danh Sách Đơn Hàng', {
      views: [{ showGridLines: true }]
    });
    
    // Title
    sheet2.mergeCells('A1:E1');
    const titleCell2 = sheet2.getCell('A1');
    titleCell2.value = stats.dateRangeText 
      ? `DANH SÁCH ĐƠN HÀNG TRONG KỲ (${stats.dateRangeText.toUpperCase()})` 
      : 'DANH SÁCH ĐƠN HÀNG MỚI CẦN XỬ LÝ';
    titleCell2.font = { name: 'Calibri', size: 14, bold: true, color: { argb: 'FFFFFFFF' } };
    titleCell2.alignment = { horizontal: 'center', vertical: 'middle' };
    titleCell2.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF800000' }
    };
    sheet2.getRow(1).height = 35;
    
    // Headers
    const headers = ['Mã Đơn', 'Khách hàng', 'Loại hình', 'Trạng thái', 'Giá trị (VNĐ)'];
    headers.forEach((h, idx) => {
      const colLetter = String.fromCharCode(65 + idx);
      const cell = sheet2.getCell(`${colLetter}3`);
      cell.value = h;
      cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFB22222' }
      };
      cell.alignment = { horizontal: 'center' };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' }
      };
    });
    sheet2.getRow(3).height = 25;
    
    // Data
    orders.forEach((order, idx) => {
      const rowNum = 4 + idx;
      sheet2.getCell(`A${rowNum}`).value = `#${order.order_code || order.id}`;
      sheet2.getCell(`B${rowNum}`).value = order.name;
      sheet2.getCell(`C${rowNum}`).value = order.category || 'Tuồng';
      
      let statusText = 'Chờ duyệt';
      if (order.status === 'confirmed') statusText = 'Đang chuẩn bị';
      else if (order.status === 'shipping') statusText = 'Đang vận chuyển';
      else if (order.status === 'completed') statusText = 'Hoàn thành';
      else if (order.status === 'cancelled') statusText = 'Đã hủy';
      
      sheet2.getCell(`D${rowNum}`).value = statusText;
      sheet2.getCell(`E${rowNum}`).value = order.total;
      sheet2.getCell(`E${rowNum}`).numberFormat = '#,##0';
      
      // Colors & alignment for status
      const statusColors = {
        'Chờ duyệt': { fg: 'FFFFF8DC', font: 'FF8B8B00' }, // Gold
        'Đang chuẩn bị': { fg: 'FFE6F2FF', font: 'FF0066CC' }, // Blue
        'Đang vận chuyển': { fg: 'FFFFF0F5', font: 'FFC71585' }, // Pink/Magenta
        'Hoàn thành': { fg: 'FFE6FBE6', font: 'FF008000' }, // Green
        'Đã hủy': { fg: 'FFFFECEC', font: 'FFCC0000' } // Red
      };
      
      const cellD = sheet2.getCell(`D${rowNum}`);
      if (statusColors[statusText]) {
        cellD.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: statusColors[statusText].fg }
        };
        cellD.font = { bold: true, color: { argb: statusColors[statusText].font } };
      }
      
      ['A', 'B', 'C', 'D', 'E'].forEach(col => {
        const cell = sheet2.getCell(`${col}${rowNum}`);
        cell.border = {
          top: { style: 'thin', color: { argb: 'FFD3D3D3' } },
          left: { style: 'thin', color: { argb: 'FFD3D3D3' } },
          bottom: { style: 'thin', color: { argb: 'FFD3D3D3' } },
          right: { style: 'thin', color: { argb: 'FFD3D3D3' } }
        };
        
        if (col === 'A' || col === 'C' || col === 'D') {
          cell.alignment = { horizontal: 'center', vertical: 'middle' };
        } else if (col === 'B') {
          cell.alignment = { horizontal: 'left', vertical: 'middle' };
        } else if (col === 'E') {
          cell.alignment = { horizontal: 'right', vertical: 'middle' };
        }
      });
      sheet2.getRow(rowNum).height = 20;
    });
    
    // Auto-fit column widths for Sheet 2
    sheet2.columns.forEach(column => {
      let maxLen = 0;
      column.eachCell({ includeEmpty: true }, cell => {
        const value = cell.value ? cell.value.toString() : '';
        maxLen = Math.max(maxLen, value.length);
      });
      column.width = Math.max(maxLen + 4, 18);
    });
    
    const now  = new Date();
    const dd   = now.getDate().toString().padStart(2, '0');
    const mm   = (now.getMonth() + 1).toString().padStart(2, '0');
    const yyyy = now.getFullYear();
    const baseName = filename || `BaoCao_HonVietPhucTrang_${dd}${mm}${yyyy}`;

    const buffer = await workbook.xlsx.writeBuffer();
    saveAs(new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    }), `${baseName}.xlsx`);
  } catch (e) {
    console.error('Lỗi khi xuất file excel:', e);
    alert('Có lỗi xảy ra khi xuất file Excel: ' + e.message);
  }
}
