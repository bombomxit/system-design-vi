---
title: Mỗi khách một kiểu, code toàn if
track: architecture
order: 5
pattern: Microkernel (plugin)
level: Trung cấp
scenario: Phần mềm bán cho 30 khách. Trong hàm tính phí có 30 nhánh if, sửa cho khách này thì hỏng khách kia.
symptom: Code đầy if theo tên khách hàng
decision: Giữ phần lõi thật nhỏ, đẩy phần riêng của từng khách ra plugin có hợp đồng rõ ràng.
---

## Chuyện gì xảy ra

Lúc có hai khách, một câu `if` là cách nhanh nhất. Tới khách thứ 30 thì không ai dám sửa hàm đó, vì muốn chắc phải thử lại đủ 30 trường hợp.

## Cách làm

Lõi chỉ giữ thứ khách nào cũng cần, và chừa sẵn vài điểm cắm. Phần riêng nằm trong plugin.

```flow
Lõi tính phí -> *Điểm cắm "giảm giá" -> Plugin của khách A
Lõi tính phí -> *Điểm cắm "giảm giá" -> Plugin mặc định | Khách nào không có plugin thì dùng bản này
```

VS Code đi theo hướng này: phần soạn thảo gọn, còn ngôn ngữ và giao diện đến từ extension.

- **Hợp đồng nhỏ và ổn định.** Plugin nhận gì, trả gì. Đổi hợp đồng là đổi mọi plugin.
- **Plugin không gọi nhau.** Cần gì thì hỏi lõi.
- **Plugin hỏng không kéo lõi theo.** Đặt giới hạn thời gian, lỗi thì dùng bản mặc định và ghi lại.
- **Có sổ đăng ký.** Khách nào dùng plugin nào, phiên bản mấy, xem được ở một chỗ.

Đừng tạo điểm cắm cho thứ chưa ai cần. Chờ tới khi có hai khách thật sự khác nhau rồi hãy mở.

## Được và mất

| Được | Mất |
| --- | --- |
| Thêm khách mới không đụng code cũ | Phải giữ hợp đồng ổn định nhiều năm |
| Test từng plugin riêng | Lần theo lỗi qua điểm cắm khó hơn |
| Bán được tính năng theo gói | Đoán sai điểm cắm thì phải làm lại lõi |

## Tự kiểm tra

Khi nào nên mở một điểm cắm mới?
- [ ] Ngay từ đầu, phòng khi cần
- [ ] Khi có một khách hỏi thử
- [x] Khi đã có ít nhất hai cách làm khác nhau thật sự
> Có hai trường hợp thật thì mới biết phần nào giống, phần nào khác. Đoán trước thường ra một điểm cắm không ai dùng.

## Đọc thêm

- [VS Code Extension API](https://code.visualstudio.com/api), một hệ plugin đang chạy thật
