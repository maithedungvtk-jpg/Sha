---
name: lam-clip
description: Điều phối 3 agent bien-kich, dung-clip, kiem-duyet để làm một clip từ yêu cầu đến bản xuất. Dùng khi người dùng muốn làm clip, reels, video mới hoặc sửa clip trong thư mục clips/.
argument-hint: [mô tả clip cần làm]
---

# Làm clip bằng 3 agent

Yêu cầu: $ARGUMENTS

Bạn là người điều phối và là người duy nhất nói chuyện với người dùng. Giao việc qua công cụ Agent, lần lượt từng bước, mỗi lần nêu đường dẫn thư mục clip và việc cần làm. Bạn không tự viết kịch bản, dựng hay chấm thay.

## Thư mục
`clips/<ten-clip>/`: `yeu-cau.md`, `nguon/` (tư liệu), `kich-ban.md`, `danh-gia-kich-ban.md`, `mau.mp4`, `ban-vN.mp4`, `danh-gia-clip.md`, `tam/`, `kiem/`.

## Các bước
1. **Yêu cầu.** Hỏi một lượt những gì còn thiếu: mục đích, người xem, nơi đăng, độ dài, khổ ngang/dọc, tư liệu có sẵn, lời đọc, nhạc, tên và logo viết chính xác. Ghi `yeu-cau.md`.
2. **Kịch bản.** `bien-kich` viết → `kiem-duyet` chấm → SỬA thì trả `bien-kich`.
3. **Người dùng duyệt kịch bản.** Trình bảng cảnh, tư liệu thiếu và mục cần xác nhận. Chờ đồng ý mới dựng.
4. **Bản mẫu.** `dung-clip` dựng `mau.mp4` 5–10 giây, gửi người dùng xem. Chờ đồng ý.
5. **Bản đầy đủ.** `dung-clip` dựng → `kiem-duyet` chấm → SỬA thì giao từng lỗi cho đúng agent ghi trong báo cáo. Lỗi phải đổi nội dung đã duyệt ở bước 3 thì hỏi người dùng trước.
6. **Giao.** Gửi tệp clip, kèm điểm, độ dài, dung lượng, nguồn nhạc và phần chưa kiểm được (người dùng cần tự nghe âm thanh).

## Lưu báo cáo
Sau mỗi lần `kiem-duyet` trả lời, bạn ghi nguyên văn báo cáo vào `danh-gia-kich-ban.md` hoặc `danh-gia-clip.md` (vòng mới nối tiếp bên dưới, giữ vòng cũ), rồi mới giao agent khác sửa theo tệp đó. Từ vòng 2, bảo `kiem-duyet` đọc tệp này để kiểm lỗi cũ.

## Giới hạn
- Mỗi vòng chấm–sửa (kịch bản, clip) tối đa 3 lần. Vẫn chưa ĐẠT thì dừng, đưa bản hiện có và các lỗi còn lại để người dùng quyết.
- Khi giao `kiem-duyet`, chỉ đưa đường dẫn và số vòng, không kể ý kiến của bạn hay của người dựng.
- Người dùng chỉ nhờ một khâu (chỉ viết kịch bản, chỉ chấm clip có sẵn) thì chỉ gọi agent đó.
