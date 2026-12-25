# Nguồn nhạc: clip AI dựng mô hình 3D M.E – T'Hospital

- **Tệp:** `nhac.wav` (bản dùng để dựng), `nhac.mp3` (bản nghe thử, 320 kb/s).
- **Nguồn:** tự tạo bằng mã `nhac.py` (numpy tổng hợp âm, ffmpeg đo âm lượng và nén mp3), ngày 25/12/2026.
- **Mẫu âm bên ngoài:** không dùng. Trống, bass, nốt nhạc, tiếng gió, tiếng "tách" đều do mã sinh ra.
- **Giai điệu:** viết riêng cho clip này, không chép nhạc của clip mẫu.
- **Giấy phép:** không có giấy phép của bên thứ ba kèm theo.
- **Thông số:** 30,000 giây, 120 phách/phút, 48 kHz, stereo, 24 bit.
- **Tạo lại:** `python3 nhac.py`

| Giây | Âm thanh |
|---|---|
| 0–2 | Trống từ khung đầu, tiếng gió lướt |
| 2–4 | Chỉ còn bass; dồn trống 3,5–4 |
| 4–18 | Nhịp chính; thêm lớp ở giây 6, 10, 14; tiếng "tách" ở giây 4, 6, 8, 10, 12, 14, 16; dồn trống 17,5–18 |
| 18–21,5 | 7 nốt cao dần, cách nhau 0,5 giây, từ 18,0 đến 21,0 |
| 21,5–22 | Lặng hoàn toàn |
| 22–26 | Cao trào, đủ các lớp |
| 26–30 | Nốt kết đúng 26,0, nhỏ dần hết ở giây 30 |
