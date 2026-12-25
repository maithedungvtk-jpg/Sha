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

## Bản 40 giây cho clip v5
- **Tệp:** `nhac40.wav` (dùng để dựng), `nhac40.mp3` (nghe thử). Tạo bằng `nhac40.py`: cùng nhạc cụ, hòa âm, giai điệu, nhịp với `nhac.py`, xếp lại mốc. Không dùng mẫu âm bên ngoài, không có giấy phép bên thứ ba.
- **Thông số:** 40,000 giây, 120 phách/phút, 48 kHz, stereo, 24 bit, −14,1 LUFS, đỉnh −1,5 dBTP.

| Giây | Âm thanh |
|---|---|
| 0–3 | Trống từ khung đầu, gió lướt |
| 3–6 | Chỉ còn bass; dồn trống 5,5–6 |
| 6–20 | Nhịp chính, thêm lớp ở 8, 12, 16; "tách" ở 6, 8, 10, 12, 14, 16, 18; dồn trống 19,5–20 |
| 20–23 | 7 nốt cao dần: 20; 20,5; 21; 21,5; 22; 22,25; 22,5 |
| 23–25,6 | Nền trầm, trống thưa, nhấn ở 24,0 |
| 25,6–26 | Lặng |
| 26–29 | Rải lên, hợp âm sáng ở 26,5, nhịp trở lại |
| 29–36 | Cao trào; từ 34 bớt trống |
| 36–40 | Nốt kết đúng 36,0, nhỏ dần hết ở giây 40 |

**Bản `nhac40b.wav` cho clip v6:** `python3 nhac40.py b`. Giống hệt `nhac40.wav`, chỉ dời 4 tiếng "tách" của bảng khối lượng sang 29,30; 29,58; 29,86; 30,15.

## Bản 45 giây cho clip v7
- **Tệp:** `nhac45.wav` (dùng để dựng), `nhac45.mp3` (nghe thử). Tạo bằng `python3 nhac40.py c`: vẫn tự tổng hợp bằng numpy, cùng nhạc cụ, hòa âm, giai điệu, nhịp; không dùng mẫu âm bên ngoài, không có giấy phép bên thứ ba.
- **Thông số:** 45,000 giây, 120 phách/phút, 48 kHz, stereo, 24 bit, −14,1 LUFS, đỉnh −1,5 dBTP.
- **Khác `nhac40b.wav`:** chèn 10 phách ở 23–28 (nhịp đủ lớp, nhấn ở 23,0 và 25,5, dồn trống 27,5–28). Mọi mốc từ 23,0 trở đi của bản 40 giây dời đúng 5 giây: lặng 30,6–31; hợp âm sáng 31,5; cao trào 34–39; nốt kết 41,0; hết ở 45. Đây là phối lại từng nốt, không cắt dán tệp cũ.
