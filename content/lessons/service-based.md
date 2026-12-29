---
title: Muốn tách ra, mà đội chỉ có sáu người
track: architecture
order: 6
pattern: Service-based
level: Trung cấp
scenario: Monolith deploy một lần mất cả buổi. Tách thành 40 microservices thì sáu người không trông nổi.
symptom: Monolith thì nặng, microservices thì quá sức
decision: Tách vài service to theo mảng nghiệp vụ, tạm giữ chung một database.
---

## Chuyện gì xảy ra

Giữa một khối và 40 mảnh có một chặng dừng ít người nhắc. Nhiều đội nhảy thẳng tới microservices rồi mất nửa năm dựng hạ tầng, trong khi việc họ cần chỉ là deploy phần thanh toán mà không đụng phần kho.

## Cách làm

Tách bốn tới mười service, mỗi cái ôm trọn một mảng: đơn hàng, kho, thanh toán, báo cáo.

```flow
Giao diện -> Đơn hàng -> *Database chung
Giao diện -> Kho -> *Database chung
Giao diện -> Báo cáo -> *Database chung | Còn chung database, nhưng mỗi bảng có một chủ
```

Vì mỗi service đủ to, phần lớn thao tác xong trong một service. Vẫn dùng được transaction bình thường, chưa cần saga.

Database chung là chỗ dễ hỏng nhất, nên đặt luật ngay từ đầu:

- Mỗi bảng có đúng một service được ghi.
- Mỗi service có một schema và một tài khoản database riêng. Tài khoản đó không có quyền ghi schema khác.
- Service khác muốn sửa thì gọi API của chủ bảng.

Giữ được luật này thì sau này tách hẳn database chỉ là chuyển nhà. Không giữ được thì bạn có một [monolith phân tán](distributed-monolith.md).

## Được và mất

| Được | Mất |
| --- | --- |
| Deploy riêng từng mảng | Đổi cấu trúc bảng vẫn phải báo nhau |
| Ít hạ tầng, sáu người trông được | Database là điểm chết chung |
| Còn transaction, còn JOIN khi đọc | Không co giãn riêng được từng phần nhỏ |

## Tự kiểm tra

Chung database mà vẫn muốn tách tiếp được sau này, cần gì nhất?
- [x] Mỗi bảng chỉ một service được ghi, chặn bằng quyền của database
- [ ] Mỗi service một ngôn ngữ lập trình
- [ ] Đặt tên bảng có tiền tố
> Quyền ghi bị chặn thật thì không ai lách được lúc gấp. Tiền tố chỉ là lời nhắc.

## Đọc thêm

- [Microservice Premium](https://martinfowler.com/bliki/MicroservicePremium.html), Martin Fowler
