import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

/**
 * Export a list of users to a fully styled Excel (.xlsx) file.
 *
 * Styles applied:
 *  - Font: Times New Roman, size 13 for all cells
 *  - Header row: bold + center + background color #F7F3E8
 *  - All cells: border (thin, all sides) + center aligned (horizontal & vertical)
 *  - File name: DataUsers_DDMMYYYY.xlsx
 *
 * @param {Array}  users    - Array of user objects
 * @param {string} [filename] - Optional custom base filename (without extension)
 */
export async function exportUsersToExcel(users, filename) {
  if (!users || users.length === 0) {
    console.warn('[exportUsersToExcel] Không có dữ liệu để xuất.');
    return;
  }

  // ── Column definitions ────────────────────────────────────────────
  const columns = [
    { header: 'STT',            key: 'stt',      width: 6  },
    { header: 'Họ và tên',      key: 'name',     width: 28 },
    { header: 'Email',          key: 'email',    width: 34 },
    { header: 'Số điện thoại',  key: 'phone',    width: 18 },
    { header: 'Vai trò',        key: 'role',     width: 20 },
    { header: 'Trạng thái',     key: 'status',   width: 18 },
    { header: 'Ngày tham gia',  key: 'joinDate', width: 18 },
    { header: 'Tổng đơn hàng',  key: 'orders',   width: 20 },
  ];

  // ── Shared style helpers ──────────────────────────────────────────
  const thinBorder = {
    top:    { style: 'thin', color: { argb: 'FF999999' } },
    left:   { style: 'thin', color: { argb: 'FF999999' } },
    bottom: { style: 'thin', color: { argb: 'FF999999' } },
    right:  { style: 'thin', color: { argb: 'FF999999' } },
  };

  const baseFont = { name: 'Times New Roman', size: 13 };

  const centerAlign = { horizontal: 'center', vertical: 'middle', wrapText: true };

  const headerFill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFF7F3E8' },   // warm cream — matches shop theme
  };

  // ── Build workbook & worksheet ────────────────────────────────────
  const wb = new ExcelJS.Workbook();
  wb.creator  = 'Hồn Việt Phục Trang';
  wb.created  = new Date();

  const ws = wb.addWorksheet('Danh sách người dùng', {
    pageSetup: { paperSize: 9, orientation: 'landscape' },
    views: [{ state: 'frozen', ySplit: 1 }],  // freeze header row
  });

  // Set column meta (width)
  ws.columns = columns.map(col => ({ key: col.key, width: col.width }));

  // ── Header row (row 1) ────────────────────────────────────────────
  const headerRow = ws.addRow(columns.map(c => c.header));
  headerRow.height = 22;

  headerRow.eachCell(cell => {
    cell.font      = { ...baseFont, bold: true };
    cell.alignment = centerAlign;
    cell.fill      = headerFill;
    cell.border    = thinBorder;
  });

  // ── Data rows ─────────────────────────────────────────────────────
  users.forEach((u, idx) => {
    const dataRow = ws.addRow({
      stt:      idx + 1,
      name:     u.name     || '',
      email:    u.email    || '',
      phone:    u.phone    || '',
      role:     u.role     || '',
      status:   u.status   || '',
      joinDate: u.joinDate || '',
      orders:   Number(u.orders) || 0,
    });

    dataRow.height = 20;

    dataRow.eachCell({ includeEmpty: true }, cell => {
      cell.font      = baseFont;
      cell.alignment = centerAlign;
      cell.border    = thinBorder;
    });
  });

  // ── Generate file & trigger download ─────────────────────────────
  const now  = new Date();
  const dd   = now.getDate().toString().padStart(2, '0');
  const mm   = (now.getMonth() + 1).toString().padStart(2, '0');
  const yyyy = now.getFullYear();
  const baseName = filename || `DataUsers_${dd}${mm}${yyyy}`;

  const buffer = await wb.xlsx.writeBuffer();
  saveAs(new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  }), `${baseName}.xlsx`);
}
