# Kịch bản demo — Bứt Phá (FashionShop FE)

Thời lượng ~15 phút. Đã chạy thử toàn bộ ngày 2026-12-11 (Chrome DevTools, 1280px và 375px): **22/22 bước PASS**.

---

## 0. Chuẩn bị trước demo

**Môi trường**

1. Postgres + BE chạy ở `localhost:3000` (`/api/v1/health/ready` phải trả `ok`).
2. FE: `npm run dev` → mở `http://localhost:5173`.
3. Mở tab ẩn danh (giỏ hàng lưu trong trình duyệt nên tab thường có thể còn đồ cũ).

**Tài khoản**

| Vai trò        | Email                      | Mật khẩu          | Ghi chú                                   |
| -------------- | -------------------------- | ----------------- | ----------------------------------------- |
| Admin          | `admin@example.com`        | `MatKhauManh123!` | Do chủ dự án cung cấp                     |
| Customer mới   | `demo.khachNN@example.com` | `DemoPass123!`    | Đăng ký ngay trong demo, đổi `NN` mỗi lần |
| Customer đã có | `demo.khach01@example.com` | `DemoPass123!`    | Dùng để demo lỗi "trùng email"            |

> Không dùng `demo.customer@example.com` để đăng nhập: tài khoản này đã tồn tại nhưng không biết mật khẩu.

**Sản phẩm dùng trong demo**

- Giày bóng đá Kinetix Striker — màu Đen, size 41 (**chỉ còn 2**, không đặt quá 2).
- Quần short chạy bộ Aeroflex Sprint — Đen / L.

---

## Phần A — Khách hàng (~7 phút)

### A1. Duyệt và tìm sản phẩm

1. Mở `/`. Giới thiệu banner và danh sách 22 sản phẩm.
2. Bấm chip **Bóng đá** → còn 5 sản phẩm.
3. Gõ **giày** vào ô tìm → còn 2 sản phẩm.
4. Gõ **zzzz** → hiện trạng thái rỗng và nút "Xóa bộ lọc".

### A2. Chi tiết sản phẩm và giỏ hàng (chưa đăng nhập)

1. Mở **Giày bóng đá Kinetix Striker**.
2. Chọn size **41** → nút "Thêm vào giỏ" bật, hiện "Chỉ còn 2 sản phẩm".
3. Bấm **Thêm vào giỏ** → toast "Đã thêm…", badge giỏ tăng.
4. Thêm **Quần short Aeroflex Sprint** (Đen / L).

### A3. Chặn khách chưa đăng nhập

1. Vào `/checkout` khi chưa đăng nhập.
2. Hộp thoại đăng nhập tự mở (`?auth=login`).

### A4. Lỗi đăng ký / đăng nhập

1. Tab **Đăng ký**, nhập `demo.khach01@example.com` → "Email này đã được đăng ký."
2. Tab **Đăng nhập**, nhập sai mật khẩu → báo sai thông tin.

### A5. Đăng ký và đặt hàng

1. Tab **Đăng ký** với email mới → tự quay lại `/checkout`, header hiện email.
2. Bấm **Đặt hàng** khi để trống → mỗi ô báo "Trường này là bắt buộc".
3. Điền đủ thông tin nhận hàng → **Đặt hàng**.
4. Chuyển sang `/orders/<mã>`: banner "Đặt hàng thành công", tạm tính 2.000.000 ₫.

### A6. Đơn của tôi và phân quyền

1. Menu tài khoản → **Đơn hàng của tôi** → đơn ở trạng thái "Chờ xác nhận".
2. Gõ `/admin` trên thanh địa chỉ → trang "Không có quyền truy cập".

---

## Phần B — Quản trị (~8 phút)

### B1. Đăng nhập admin và xử lý đơn

1. Đăng xuất. Vào `/admin/orders` → hộp thoại đăng nhập → đăng nhập admin.
2. Đơn vừa đặt nằm đầu danh sách. Mở đơn.
3. **Xác nhận đơn** → hộp thoại → Xác nhận → "Đã xác nhận".
4. **Bắt đầu giao hàng** → "Đang giao".
5. **Đánh dấu đã giao** → "Đã giao", hết nút thao tác.
6. (Tùy chọn) Với đơn khác đang "Chờ xác nhận": **Hủy đơn** → hộp thoại ghi "Hàng sẽ được hoàn lại kho" → "Đã hủy".

### B2. Danh mục sản phẩm (thương hiệu, danh mục, môn thể thao, màu sắc)

1. Duyệt qua 4 mục ở menu trái, mỗi mục tải sạch.
2. **Thương hiệu**: Thêm "Demo Brand" → xóa.
3. Thêm thương hiệu tên "aeroflex" → lỗi "Tên này đã được sử dụng." ngay dưới ô Tên.
4. **Màu sắc**: Thêm `demo-pink` → thêm lại cùng mã → "Mã màu đã tồn tại." → sửa tên → xóa.

### B3. Tạo và sửa sản phẩm

1. **Sản phẩm → Thêm sản phẩm**.
2. Điền giá, thương hiệu, danh mục, môn thể thao, tên, mô tả, trạng thái "Đang bán".
3. **Thêm biến thể** hai lần: size 41 và 42, màu Đen, tồn kho 5.
4. Chọn ảnh (JPEG/PNG/WebP, tối đa 5 MB) → ảnh tải lên và hiện bản xem trước.
5. **Tạo sản phẩm** → toast "Đã tạo sản phẩm.", chuyển sang trang sửa. Sản phẩm xuất hiện ở storefront.
6. Đổi giá gốc → **Lưu** → toast "Đã lưu thay đổi."

### B4. Import từ Excel

1. **Sản phẩm → Import**. Bấm **Tải file mẫu**.
2. Chọn file không phải .xlsx → "Chỉ nhận file Excel .xlsx."
3. Chọn file .xlsx sai dữ liệu → **Kiểm tra file** → bảng lỗi (sheet, dòng, cột, khóa SP).
4. Chọn file .xlsx hợp lệ → **Kiểm tra file** → "File hợp lệ" (số sản phẩm, biến thể, ảnh).
5. **Import** → "Đã tạo N sản phẩm" (trạng thái Nháp, khách chưa thấy).

> Trong file import, cột `gender` phải là `men`, `women`, `unisex` hoặc `kids`.

---

## Kết quả chạy thử

| Phần  | Nội dung                                                                              | Kết quả |
| ----- | ------------------------------------------------------------------------------------- | ------- |
| A1–A6 | Duyệt, giỏ hàng, chặn khách, lỗi đăng ký/đăng nhập, checkout, đơn của tôi, phân quyền | PASS    |
| B1    | Xác nhận → giao → hoàn tất đơn; hủy đơn                                               | PASS    |
| B2    | CRUD thương hiệu, danh mục, màu sắc; lỗi trùng tên/mã                                 | PASS    |
| B3    | Tạo (biến thể + upload ảnh) và sửa sản phẩm                                           | PASS    |
| B4    | Import: sai định dạng, sai dữ liệu, hợp lệ                                            | PASS    |

**Chưa chạy thử:** xóa thương hiệu/danh mục/môn/màu đang được sử dụng (lỗi `*_IN_USE`). Không thử trên dữ liệu seed thật; nên gán một sản phẩm vào mục do mình tạo (vd "Demo Cat") rồi xóa mục đó.

## Nếu có sự cố khi demo

- **BE không lên**: kiểm tra Docker/Postgres, chạy `npm run dev` ở `FashionShop_BE`.
- **Hết tồn kho size 41**: chọn size/màu hoặc sản phẩm khác, số lượng 1.
- **Đăng nhập admin lỗi**: không tự sửa DB; báo người phụ trách tài khoản.
