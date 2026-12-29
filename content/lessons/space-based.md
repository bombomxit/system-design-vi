---
title: Mở bán vé lúc 10 giờ, database chết lúc 10 giờ 01
track: architecture
order: 7
pattern: Space-based
level: Nâng cao
scenario: 200.000 người chờ sẵn. Thêm bao nhiêu máy web cũng vậy, vì tất cả cùng đổ vào một database.
symptom: Thêm máy chủ không đỡ, nghẽn vẫn ở database
decision: Xử lý trên bộ nhớ ngay tại chỗ, ghi xuống database sau.
---

## Chuyện gì xảy ra

Tải tăng đột ngột thì máy web dễ thêm, database thì không. Mỗi lần đẩy nghẽn xuống một tầng, nó lại dồn vào tầng khó mở rộng nhất.

## Cách làm

Đưa dữ liệu đang nóng lên bộ nhớ, và cho database ra khỏi đường đi của yêu cầu.

```flow
Khách -> *Máy xử lý có sẵn dữ liệu trong bộ nhớ -> Trả lời ngay
Máy xử lý ~> Hàng đợi ~> Bộ ghi ~> Database | Ghi sau, theo tốc độ database chịu được
```

- **Chia dữ liệu theo khu.** Mỗi khu ghế do một máy giữ, nên hai người giành một ghế sẽ gặp nhau ở cùng một chỗ.
- **Có bản sao trong bộ nhớ của máy khác.** Một máy chết thì máy kia tiếp quản.
- **Hàng đợi phải bền.** Đây là nơi duy nhất giữ đơn chưa kịp ghi xuống. Báo thành công cho khách sau khi hàng đợi đã nhận.
- **Có đường nạp lại.** Khởi động lại thì đọc từ database, rồi áp tiếp phần còn trong hàng đợi.

Trước khi làm tới mức này, thử cách rẻ hơn: phòng chờ ảo, cho vào từng đợt. Nhiều trang bán vé chỉ cần vậy.

## Được và mất

| Được | Mất |
| --- | --- |
| Chịu được tải dồn cục | Khó làm và khó thử nhất trong các kiểu |
| Database không còn là nút cổ chai | Database có lúc cũ hơn thực tế |
| Trả lời trong vài mili giây | Tốn bộ nhớ, tốn tiền |

## Tự kiểm tra

Khi nào được báo khách "đặt vé thành công"?
- [x] Sau khi hàng đợi bền đã nhận đơn
- [ ] Ngay khi bộ nhớ đã đổi
- [ ] Chỉ khi database đã ghi
> Chỉ nằm trong bộ nhớ thì mất điện là mất đơn. Chờ database thì quay lại đúng chỗ nghẽn cũ.

## Đọc thêm

- [Space-based architecture](https://en.wikipedia.org/wiki/Space-based_architecture), Wikipedia
- [Queue-Based Load Leveling](https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling), Microsoft
