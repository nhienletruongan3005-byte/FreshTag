# FreshTag – website dựng lại từ đầu

## Cách thử
1. Giải nén ZIP.
2. Mở `index.html` để thử tải ảnh và phân tích màu.
3. Camera cần trang HTTPS hoặc localhost. Trên GitHub Pages sẽ có HTTPS.
4. Chọn ảnh tag, sau đó bấm **Phân tích màu tag**.

## Đưa lên GitHub Pages
1. Đăng nhập GitHub và tạo repository mới, ví dụ `FreshTag`.
2. Chọn Public. Có thể bỏ chọn Add a README vì ZIP đã có README.
3. Giải nén ZIP trên điện thoại/máy tính.
4. Mở repository → Add file → Upload files.
5. Tải 4 file bên trong thư mục `FreshTag-Start-From-Zero` lên thư mục gốc của repository: `index.html`, `styles.css`, `app.js`, `README.md`. Đừng tải nguyên thư mục lồng vào.
6. Bấm Commit changes.
7. Vào Settings → Pages.
8. Build and deployment: chọn Deploy from a branch.
9. Branch: `main`; folder: `/(root)`; bấm Save.
10. Đợi GitHub triển khai và mở đường dẫn xuất hiện ở trang Pages.

## Giới hạn khoa học
Màu tham chiếu trong app.js là màu minh họa theo mô tả, chưa được hiệu chuẩn. Ngưỡng Delta E cũng chỉ là ngưỡng kỹ thuật để nguyên mẫu hoạt động, không phải ngưỡng phát hiện thịt hỏng. Muốn kết luận có cơ sở cần đối chiếu màu với kết quả kiểm nghiệm độc lập trên mẫu thịt heo nạc. Không dùng nguyên mẫu này để xác nhận an toàn thực phẩm.


## Cập nhật bộ màu thử nghiệm
- Có 16 màu tham chiếu chia thành 3 nhóm theo thang màu FreshTag.
- Ngưỡng Delta E 1976 tối đa hiện đặt ở 20 để thử giao diện; cần hiệu chuẩn bằng ảnh tag thật và kết quả kiểm nghiệm trước khi dùng trong nghiên cứu.
- Có 6 nút màu mô phỏng để kiểm tra logic Mức 1, 2, 3. Các nút mô phỏng không phải phép đo thực nghiệm.
- Khi tải ảnh, hãy cắt ảnh để tag chiếm phần lớn khung hình; thuật toán lấy mẫu vùng trung tâm ảnh.
