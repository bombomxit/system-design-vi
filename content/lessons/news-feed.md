---
title: Người có hai triệu người theo dõi vừa đăng bài
track: design
order: 5
pattern: Bảng tin (fan-out)
level: Nâng cao
scenario: Bình thường đăng bài mất 50 ms. Một ca sĩ đăng, hàng đợi dồn hai triệu việc và mọi người khác chờ theo.
symptom: Bảng tin nhanh với người thường, nghẽn khi người nổi tiếng đăng
decision: Người thường thì chép sẵn vào bảng tin người theo dõi. Người nổi tiếng thì ghép lúc đọc.
---

## Chuyện gì xảy ra

Có hai cách làm bảng tin, và cách nào cũng gãy ở một đầu.

**Ghép lúc đọc:** mở app thì lấy bài mới của 500 người mình theo dõi rồi trộn lại. Đăng thì nhẹ, đọc thì nặng, mà người ta đọc nhiều hơn đăng rất nhiều.

**Chép lúc ghi:** đăng một bài thì chép mã bài vào bảng tin của từng người theo dõi. Đọc rất nhanh, nhưng người có hai triệu người theo dõi thì một bài thành hai triệu lần ghi.

## Cách làm

Dùng cả hai, chia theo số người theo dõi.

```flow
Người thường đăng ~> *Chép mã bài vào từng bảng tin
Người nổi tiếng đăng -> Chỉ lưu bài của họ
Mở app -> Bảng tin chép sẵn -> *Trộn bài người nổi tiếng -> Hiện
```

- **Bảng tin chỉ giữ mã bài**, khoảng 500 mã mới nhất trong Redis. Nội dung lấy riêng và có cache. Sửa bài thì chỉ sửa một nơi.
- **Bỏ qua người lâu không vào.** Ai 30 ngày không mở app thì thôi chép, khi họ quay lại thì dựng lại.
- **Xóa bài, chặn nhau:** kiểm tra lúc hiện, đừng đi xóa ở hai triệu bảng tin.
- **Lật trang bằng mốc**, không dùng số trang. "Lấy 20 bài cũ hơn bài X" thì có bài mới chen vào cũng không bị lặp.

Ngưỡng "nổi tiếng" tùy hệ thống. Bắt đầu từ chỗ một lần đăng làm hàng đợi chậm quá mức bạn chấp nhận.

## Được và mất

| Được | Mất |
| --- | --- |
| Mở app nhanh với mọi người | Hai đường xử lý, phải thử cả hai |
| Một người đăng không làm nghẽn tất cả | Dữ liệu lặp lại nhiều |
| | Bài có thể tới trễ vài giây |

## Tự kiểm tra

Bạn vừa đăng bài và mở lại bảng tin ngay mà chưa thấy bài mình. Sửa sao cho gọn?
- [x] Luôn trộn bài của chính mình lúc đọc
- [ ] Chép xong hết mới báo đăng thành công
- [ ] Bắt khách tải lại trang
> Chỉ người đăng mới để ý chuyện này. Trộn thêm bài của một người lúc đọc thì gần như miễn phí.

## Đọc thêm

- [Designing Data-Intensive Applications](https://dataintensive.net/), Martin Kleppmann, có ví dụ bảng tin mạng xã hội
