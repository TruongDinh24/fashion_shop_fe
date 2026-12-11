export const adminProductImportVi = {
  title: 'Import sản phẩm từ Excel',
  open: 'Import từ Excel',
  backToList: 'Về danh sách sản phẩm',
  template: {
    title: '1. Tải file mẫu',
    description:
      'File mẫu có sẵn sheet "products", "variants", "images" (không bắt buộc) và sheet "reference" liệt kê thương hiệu, danh mục, môn thể thao, mã màu hiện có.',
    stepProducts: 'Điền mỗi sản phẩm một dòng ở sheet "products" với một khóa riêng (ví dụ P1).',
    stepVariants:
      'Điền các biến thể ở sheet "variants", mỗi sản phẩm cần ít nhất một dòng, nối bằng "productKey".',
    stepImages:
      'Muốn có ảnh: tải ảnh lên trước ở trang sản phẩm, rồi dán đường dẫn vào sheet "images".',
    stepReference:
      'Dùng sheet "reference" để lấy đúng mã. Hãy tải lại file mẫu sau khi thêm thương hiệu, danh mục hoặc màu mới.',
    download: 'Tải file mẫu',
    downloading: 'Đang tải...',
  },
  upload: {
    title: '2. Chọn file Excel',
    drop: 'Kéo thả file .xlsx vào đây',
    choose: 'Hoặc bấm để chọn file',
    hint: 'Chỉ nhận .xlsx, tối đa {{maxMib}} MB, tối đa {{maxProducts}} sản phẩm mỗi file.',
    replace: 'Chọn file khác',
  },
  actions: {
    check: 'Kiểm tra file',
    checking: 'Đang kiểm tra...',
    import: 'Import',
    importing: 'Đang import...',
    importAnother: 'Import file khác',
  },
  summary: {
    title: 'File hợp lệ',
    description: 'Chưa có gì được tạo. Bấm Import để tạo sản phẩm.',
    products: 'Sản phẩm',
    variants: 'Biến thể',
    images: 'Ảnh',
  },
  warnings: {
    title: 'Cảnh báo (không chặn import)',
  },
  errorPanel: {
    title_one: '{{count}} lỗi, chưa có gì được import',
    title_other: '{{count}} lỗi, chưa có gì được import',
    filterLabel: 'Lọc theo sheet',
    filterAll: 'Tất cả',
    more_one: 'Và {{count}} lỗi nữa. Hãy sửa các lỗi trên rồi tải file lên lại.',
    more_other: 'Và {{count}} lỗi nữa. Hãy sửa các lỗi trên rồi tải file lên lại.',
    columns: {
      sheet: 'Sheet',
      row: 'Dòng',
      column: 'Cột',
      key: 'Khóa SP',
      message: 'Lỗi',
    },
  },
  result: {
    title_one: 'Đã tạo {{count}} sản phẩm',
    title_other: 'Đã tạo {{count}} sản phẩm',
    draftNote:
      'Sản phẩm mới ở trạng thái Nháp (khách chưa thấy) trừ khi file đã đặt trạng thái khác.',
    columns: {
      key: 'Khóa',
      row: 'Dòng',
      slug: 'Đường dẫn',
      view: 'Xem',
    },
    view: 'Mở sản phẩm',
  },
  errors: {
    generic: 'Không import được. Vui lòng thử lại.',
    network:
      'Không kết nối được máy chủ. Kiểm tra mạng, hoặc file có thể quá lớn, rồi thử lại.',
    rateLimited: 'Bạn thao tác quá nhiều lần. Vui lòng thử lại sau ít phút.',
    unauthorized: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.',
    forbidden: 'Bạn không có quyền import sản phẩm.',
    fileRequired: 'Hãy chọn đúng một file .xlsx.',
    notXlsx: 'Chỉ nhận file Excel .xlsx.',
    fileEmpty: 'File trống.',
    fileTooLarge: 'File quá lớn (tối đa {{maxMib}} MB).',
    invalidFile: 'Đây không phải file Excel (.xlsx) hợp lệ.',
    validationFailed: 'File có dữ liệu chưa hợp lệ. Sửa file Excel rồi chọn lại.',
    conflict:
      'SKU hoặc đường dẫn đã tồn tại (hoặc vừa bị dùng). Chưa có gì được import. Sửa file rồi thử lại.',
    tooManyRows:
      'File vượt giới hạn: tối đa {{maxProducts}} sản phẩm, {{maxVariants}} dòng biến thể, {{maxImages}} dòng ảnh.',
    missingColumns: 'Thiếu sheet hoặc cột bắt buộc. Hãy dùng file mẫu.',
  },
} as const
