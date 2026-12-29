---
title: Tải video 800 MB mà không treo trình duyệt
track: design
order: 11
pattern: Xử lý video (pipes and filters)
level: Trung cấp
scenario: Giảng viên tải video 800 MB, thanh tiến trình đứng ở 99% rồi báo lỗi.
symptom: Việc dài, nhiều bước, hay hết giờ
decision: Nhận file xong là trả lời ngay, phần xử lý chia thành từng bước chạy nền và thử lại được.
---

## Chuyện gì xảy ra

Một request đang gánh quá nhiều: nhận file, kiểm tra, chuyển sang 360p và 720p, cắt ảnh bìa, rồi lưu. Việc này mất nhiều phút, trong khi proxy thường ngắt sau khoảng một phút. Đứt ở bước cuối là làm lại từ đầu.

## Cách làm

```flow
Trình duyệt -> Kho file | Tải thẳng lên bằng link ký sẵn, không qua API
Trình duyệt -> API -> *Hàng đợi | Báo đã tải xong, API trả lời ngay
Hàng đợi ~> Kiểm tra ~> Chuyển mã ~> Ảnh bìa ~> Sẵn sàng | Mỗi bước tự thử lại
```

- **Lưu trạng thái từng bước** trong database: đang chờ, đang chạy, xong, lỗi. Giao diện đọc từ đó.
- **Chạy lại phải ra kết quả cũ.** Ghi file vào đường dẫn cố định như `video/42/720p.mp4`, chạy hai lần vẫn chỉ một file.
- **Lỗi mãi thì để riêng.** Sau vài lần thử, chuyển việc vào dead letter queue và báo người trực. Một video hỏng không được chặn cả hàng.

## Được và mất

| Được | Mất |
| --- | --- |
| Người dùng không phải giữ tab | Phải có màn hình "đang xử lý" |
| Hỏng bước nào chạy lại bước đó | Thêm hàng đợi và worker phải trông |
| Tăng riêng số worker chuyển mã | Trạng thái nằm nhiều nơi hơn |

## Tự kiểm tra

Worker chết giữa lúc chuyển mã, hàng đợi giao lại việc. Cần gì để không ra hai bản video?
- [ ] Hàng đợi hứa giao đúng một lần
- [x] Ghi ra đường dẫn cố định theo mã video
- [ ] Tăng thời gian chờ của worker
> Hầu hết hàng đợi có thể giao một việc nhiều lần. Bước xử lý phải chịu được chuyện đó.

## Đọc thêm

- [Pipes and Filters](https://learn.microsoft.com/en-us/azure/architecture/patterns/pipes-and-filters), Microsoft
