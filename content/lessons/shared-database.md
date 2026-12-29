---
title: Đổi tên một cột, đội khác gọi điện
track: microservices
order: 5
pattern: Mỗi service một database
level: Trung cấp
scenario: Bạn đổi tên một cột trong bảng của mình. Mười phút sau, báo cáo của đội khác chết. Bạn không biết họ đang đọc bảng đó.
symptom: Không dám đổi bảng vì không biết ai đang đọc
decision: Bảng là chuyện riêng của service. Ai cần dữ liệu thì đi qua API, sự kiện, hoặc bản sao dành riêng cho họ.
---

## Chuyện gì xảy ra

Đọc thẳng database của nhau là cách nhanh nhất để lấy dữ liệu, nên nó lan rất nhanh. Từ lúc đó, tên cột của bạn trở thành API công khai mà bạn không hề biết.

## Cách làm

```flow
Báo cáo -> Bảng của Đơn hàng | Trước: đọc chui, không ai quản
Báo cáo -> *API Đơn hàng | Cần ít dòng, cần mới nhất
Đơn hàng ~> *Bản sao cho báo cáo | Cần nhiều dòng, chậm vài phút cũng được
```

Tìm ra ai đang đọc trước khi cắt. Cấp cho mỗi ứng dụng một tài khoản database riêng, rồi xem tài khoản nào chạm vào bảng của mình. Chưa làm bước này mà đổi mật khẩu chung thì sẽ có nhiều cuộc gọi lúc nửa đêm.

Còn nếu báo cáo cần nối bảng của ba service? Đừng gọi ba API rồi tự nối 100.000 dòng. Cho dữ liệu chảy về một kho phân tích và nối ở đó. Cột trong kho là hợp đồng, có người chịu trách nhiệm khi đổi.

Chưa tách ngay được thì tạm làm một view. Bên ngoài đọc view, bên trong bạn đổi bảng thoải mái miễn là view vẫn trả như cũ.

## Được và mất

| Được | Mất |
| --- | --- |
| Đổi bảng lúc nào cũng được | Mất JOIN trực tiếp giữa các mảng |
| Mỗi service chọn loại database hợp với nó | Dữ liệu lặp ở vài nơi, có lúc lệch |
| Truy vấn nặng của người khác không làm mình chậm | Thêm API hoặc luồng đồng bộ |

## Tự kiểm tra

Đội báo cáo cần quét toàn bộ đơn của năm ngoái. Cho họ dùng gì?
- [ ] Tài khoản đọc vào database chính
- [ ] API lấy từng đơn
- [x] Một bản sao riêng, cập nhật định kỳ
> Quét cả năm trên database chính làm chậm khách đang mua. Gọi API từng đơn thì chạy tới sáng.

## Đọc thêm

- [Database per service](https://microservices.io/patterns/data/database-per-service.html), microservices.io
