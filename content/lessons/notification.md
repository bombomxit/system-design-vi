---
title: Khách nhận năm thông báo giống hệt nhau lúc 3 giờ sáng
track: design
order: 7
pattern: Hệ thống thông báo
level: Trung cấp
scenario: Service đơn hàng thử lại năm lần. Mỗi lần thử là một tin nhắn, và không ai hỏi giờ này khách có đang ngủ không.
symptom: Gửi trùng, gửi sai giờ, không biết tin có tới không
decision: Gom việc gửi về một nơi: chống trùng, hỏi lựa chọn của khách, rồi mới xếp hàng theo từng kênh.
---

## Chuyện gì xảy ra

Ban đầu mỗi service tự gọi API gửi email. Về sau có thêm SMS, thông báo đẩy, Zalo. Mỗi nơi tự lo thử lại và mẫu tin, không nơi nào biết khách đã tắt thông báo.

## Cách làm

```flow
Các service ~> *Nơi nhận: chống trùng, hỏi lựa chọn -> Mẫu tin
Mẫu tin ~> Hàng đợi email ~> Nhà cung cấp email
Mẫu tin ~> Hàng đợi SMS ~> Nhà cung cấp SMS | Mỗi kênh một hàng đợi riêng
```

- **Chống trùng bằng mã sự kiện.** `don-123-da-giao` gửi hai lần thì chỉ ra một tin. Thời gian ghi nhận mã này nên dài hơn thời gian các bên còn thử lại.
- **Chia loại tin.** Mã đăng nhập phải đi ngay, kể cả lúc 3 giờ sáng. Khuyến mãi thì chờ tới 8 giờ, và khách tắt được.
- **Mỗi kênh một hàng đợi.** Nhà cung cấp SMS chậm thì email vẫn đi.
- **Tôn trọng giới hạn của nhà cung cấp.** Họ cho 100 tin mỗi giây thì worker chỉ gửi 100.
- **Gom tin.** 20 người thích bài trong một phút thì gửi một tin "20 người đã thích".

"Đã gửi" chỉ có nghĩa là nhà cung cấp đã nhận. Muốn biết có tới không thì nghe webhook họ báo về. Địa chỉ nào báo không tồn tại thì ngừng gửi, nếu không uy tín email của bạn sẽ tụt và cả những thư khác cũng vào mục rác.

Đừng ghi mã đăng nhập vào log.

## Được và mất

| Được | Mất |
| --- | --- |
| Khách nhận đúng một tin, đúng giờ | Thêm một service ai cũng phụ thuộc |
| Đổi nhà cung cấp sửa một chỗ | Phải nuôi mẫu tin và bảng lựa chọn |

## Tự kiểm tra

Khách đã tắt mọi thông báo, rồi bấm "Quên mật khẩu". Có gửi email không?
- [x] Có, vì khách vừa tự yêu cầu
- [ ] Không, khách đã tắt hết
- [ ] Hỏi lại khách trước
> Lựa chọn tắt áp dụng cho tin mình muốn gửi. Tin khách đang chờ để làm tiếp việc của họ thì khác.

## Đọc thêm

- [Email sender guidelines](https://support.google.com/mail/answer/81126), Google
