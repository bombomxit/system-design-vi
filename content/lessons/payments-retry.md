---
title: Bấm trả tiền, màn hình quay mãi. Tiền đi chưa?
track: reliability
order: 1
pattern: Idempotency key
level: Trung cấp
scenario: Cổng thanh toán đã trừ tiền nhưng câu trả lời bị rớt giữa đường, khách bấm lại lần nữa.
symptom: Hết giờ chờ, không biết đã xong chưa
decision: Mỗi lần trả tiền có một mã riêng, gửi lại bao nhiêu lần cũng chỉ trừ một lần.
---

## Chuyện gì xảy ra

Hết giờ chờ chỉ nói rằng bạn chưa nhận được câu trả lời. Tiền có thể đã trừ, chưa trừ, hoặc đang trừ. Coi như thất bại thì khách trả hai lần. Coi như thành công thì có thể giao hàng miễn phí.

## Cách làm

Tạo mã một lần cho mỗi ý định trả tiền, lưu vào database trước khi gọi, rồi gửi kèm trong mọi lần thử.

```flow
API -> *Lưu mã pay_8f3 -> Cổng thanh toán | Lần 1: đã trừ tiền, rớt câu trả lời
API -> *Mã pay_8f3 -> Cổng thanh toán | Lần 2: cùng mã, nhận lại kết quả cũ
```

- **Cùng ý định, cùng mã.** Tạo mã mới cho mỗi lần thử là mất tác dụng.
- **Giãn dần thời gian chờ:** 1 giây, 2 giây, 4 giây, cộng thêm chút ngẫu nhiên để nghìn máy không thử lại cùng nhịp.
- **Có giới hạn.** Sau vài lần thì để trạng thái "đang xác minh" và hỏi lại cổng bằng việc chạy nền.
- **Chỉ thử lại lỗi tạm thời.** Thẻ hết tiền thì thử nữa cũng vậy.

Với khách, nói thật: "Đang xác minh thanh toán, đừng bấm lại". Câu này cứu được nhiều cuộc gọi tổng đài.

## Được và mất

| Được | Mất |
| --- | --- |
| Không trừ tiền hai lần | Phải lưu mã và kết quả một thời gian |
| Tự phục hồi khi mạng chập chờn | Thêm trạng thái "đang xác minh" |
| Khách bấm lại thoải mái | Mọi nơi gọi đều phải truyền mã |

## Tự kiểm tra

Gọi cổng thanh toán bị hết giờ chờ, làm gì trước?
- [ ] Tạo giao dịch mới
- [ ] Báo khách thanh toán thất bại
- [x] Gửi lại hoặc tra cứu bằng đúng mã cũ
> Chỉ cổng thanh toán biết tiền đã đi chưa. Mã cũ cho phép hỏi lại mà không trừ thêm.

## Đọc thêm

- [Idempotent requests](https://docs.stripe.com/api/idempotent_requests), Stripe
- [Making retries safe](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/), AWS
