---
title: Redis chết lúc 9 giờ sáng, database chết theo
track: scale
order: 2
pattern: Cache-aside
level: Trung cấp
scenario: Trang chủ nhanh nhờ Redis, cho đến khi một khóa nóng hết hạn đúng giờ cao điểm.
symptom: Đọc nhiều, database quá tải
decision: Đọc cache trước, ghi database rồi xóa cache, và chỉ cho một request đi lấy lại dữ liệu.
---

## Chuyện gì xảy ra

Cache trả lời 95% lượt đọc, nên database chỉ thấy 5%. Khi khóa của trang chủ hết hạn, 2.000 request cùng lúc không thấy dữ liệu và cùng chạy một câu truy vấn nặng. Database nghẽn, request chờ lâu hơn, người dùng bấm tải lại, tải càng tăng.

## Cách làm

```flow
API -> Redis | Có thì trả về luôn
API -> *Khóa theo key -> Postgres -> Redis | Không có: một request đi lấy, số còn lại chờ
```

- **Ghi:** cập nhật database trước, rồi xóa khóa trong cache. Lần đọc sau tự nạp lại.
- **Chống dồn:** khi thiếu dữ liệu, chỉ một request được đi lấy. Các request khác chờ một chút hoặc nhận bản cũ.
- **Lệch giờ hết hạn:** cộng thêm vài phút ngẫu nhiên, để nghìn khóa không hết hạn cùng lúc.
- **Redis chết:** đặt thời gian chờ ngắn và giới hạn số truy vấn xuống database. Trả lỗi cho một phần còn hơn sập tất cả.

## Được và mất

| Được | Mất |
| --- | --- |
| Đọc rất nhanh | Có lúc thấy dữ liệu cũ |
| Bớt tải cho database | Hệ thống dễ phụ thuộc hẳn vào cache |
| Dễ thêm vào code có sẵn | Phải nhớ xóa đúng khóa khi ghi |

Số dư ví hay tồn kho lúc trả tiền thì đọc thẳng database.

## Tự kiểm tra

Vừa cập nhật giá sản phẩm trong database, nên làm gì với cache?
- [x] Xóa khóa để lần đọc sau nạp lại
- [ ] Đợi nó tự hết hạn
- [ ] Ghi vào cache trước, database sau
> Xóa sau khi ghi thì cửa sổ dữ liệu cũ rất ngắn. Ghi cache trước mà database lỗi là khách thấy giá không có thật.

## Đọc thêm

- [Cache-Aside](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside), Microsoft
