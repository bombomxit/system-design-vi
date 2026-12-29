---
title: Đã trả tiền vé, khách sạn báo hết phòng
track: data
order: 1
pattern: Saga
level: Nâng cao
scenario: Một chuyến đi gồm vé máy bay, khách sạn và thanh toán, mỗi thứ do một service giữ.
symptom: Một giao dịch trải qua nhiều service
decision: Chia thành từng bước có cách bù lại, và để bước khó hoàn tác xuống cuối.
---

## Chuyện gì xảy ra

Ba service, ba database, không có `ROLLBACK` chung. Vé đã giữ, tiền đã trừ, rồi khách sạn báo hết phòng. Khách mất tiền mà không có chuyến đi, còn nhân viên phải sửa tay từng đơn.

## Cách làm

Mỗi bước đi kèm một bước bù. Có một nơi điều phối và nhớ đang ở bước nào.

```flow
Điều phối -> Giữ vé -> Giữ phòng -> *Thu tiền | Thuận lợi: việc khó hoàn tác để cuối
Hết phòng -> *Điều phối -> Nhả vé -> Báo khách | Hỏng giữa chừng: bù ngược lại
```

- **Giữ chỗ trước, thu tiền sau.** Nhả một chỗ giữ thì dễ, hoàn tiền thì chậm và khách khó chịu.
- **Bù là một hành động mới.** Hoàn tiền tạo thêm một giao dịch trong sổ. Nó không xóa được giao dịch cũ, và email đã gửi thì không lấy lại được.
- **Mỗi bước phải gọi lại được.** Điều phối chết rồi sống lại sẽ gọi lại bước dở, nên cần [khóa chống trùng](payments-retry.md).
- **Bước bù cũng có thể lỗi.** Thử lại mãi vẫn không được thì đưa vào danh sách cho người xử lý.

Ít bước thì các service tự nghe sự kiện của nhau cũng ổn. Từ bốn bước trở lên, nên có điều phối để còn biết đơn đang kẹt ở đâu.

## Được và mất

| Được | Mất |
| --- | --- |
| Không khóa dữ liệu xuyên service | Có lúc người khác thấy trạng thái dở dang |
| Mỗi service giữ database riêng | Phải viết và thử cả đường bù |
| Biết rõ đơn đang ở bước nào | Thêm một nơi lưu trạng thái |

## Tự kiểm tra

Nên thu tiền ở bước nào?
- [ ] Đầu tiên, để chắc khách có tiền
- [x] Sau khi đã giữ được vé và phòng
- [ ] Lúc nào cũng được
> Nhả chỗ giữ gần như miễn phí. Hoàn tiền thì tốn phí, tốn ngày và mất lòng khách.

## Đọc thêm

- [Saga](https://microservices.io/patterns/data/saga.html), microservices.io
