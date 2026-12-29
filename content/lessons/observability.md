---
title: Khách kêu chậm, biểu đồ vẫn xanh
track: reliability
order: 6
pattern: Bốn tín hiệu vàng
level: Trung cấp
scenario: Bảng theo dõi báo CPU 30% và mọi thứ ổn, trong khi khách gọi tổng đài vì không thanh toán được.
symptom: Khách báo lỗi trước cả hệ thống cảnh báo
decision: Đo thứ người dùng cảm nhận, cảnh báo theo thứ đó, và nối mọi log bằng một mã request.
---

## Chuyện gì xảy ra

CPU và RAM cho biết máy có bận không. Chúng không cho biết khách có mua được hàng không. Thời gian phản hồi trung bình cũng hay lừa: 95 lượt mất 0,1 giây và 5 lượt mất 10 giây cho ra trung bình 0,6 giây, nghe rất ổn. Năm khách kia đã bỏ đi.

## Cách làm

Với mỗi tính năng quan trọng, đo bốn thứ:

- **Độ trễ:** xem p95 và p99, tách lượt lỗi khỏi lượt thành công.
- **Lưu lượng:** số lượt mỗi giây. Tụt đột ngột cũng là sự cố.
- **Lỗi:** tỷ lệ lượt hỏng, gồm cả lượt trả 200 mà nội dung sai.
- **Độ đầy:** kết nối database, hàng đợi, đĩa. Thứ này báo trước khi sập.

```flow
Trình duyệt -> API -> Đơn hàng -> *Thanh toán | Cùng một mã request đi hết đường
Metric -> Trace -> Log | Có chuyện, rồi ở đâu, rồi vì sao
```

Đặt mục tiêu cụ thể: 99,9% lượt thanh toán thành công trong 30 ngày. Nếu tính theo thời gian, mức đó cho phép hỏng khoảng 43 phút mỗi tháng. Cảnh báo khi đang tiêu phần này quá nhanh.

Chỉ gọi người dậy lúc 2 giờ sáng khi khách đang bị ảnh hưởng và có việc để làm. Còn lại để sáng xem.

## Được và mất

| Được | Mất |
| --- | --- |
| Biết trước khi khách gọi | Tốn chỗ lưu log và trace |
| Tìm ra chỗ hỏng nhanh | Phải gắn mã request ở mọi service |
| Ít báo động giả | Cần thống nhất mục tiêu với bên kinh doanh |

Đừng ghi mật khẩu, token hay số thẻ vào log.

## Tự kiểm tra

Cảnh báo nào đáng đánh thức người trực?
- [ ] CPU một máy lên 85%
- [x] 5% lượt thanh toán lỗi trong 10 phút
- [ ] Đĩa đầy 60%
> Thanh toán lỗi là khách đang mất tiền và mất kiên nhẫn. CPU cao có khi chỉ là máy đang làm việc.

## Đọc thêm

- [Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/), Google SRE
- [Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/), OpenTelemetry
