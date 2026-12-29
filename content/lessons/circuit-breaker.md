---
title: Đối tác chậm 20 giây, cả trang của mình sập
track: reliability
order: 2
pattern: Circuit breaker
level: Trung cấp
scenario: API báo giá của đối tác chậm dần vào giờ cao điểm, rồi cả trang đăng nhập cũng không vào được.
symptom: Một đối tác chậm kéo cả hệ thống sập
decision: Đặt thời gian chờ ngắn, giới hạn số kết nối cho từng đối tác, và ngừng gọi khi họ đang hỏng.
---

## Chuyện gì xảy ra

Máy chủ có 50 kết nối. Bình thường mỗi lượt gọi đối tác mất 0,2 giây, nên phục vụ được 250 lượt mỗi giây. Đối tác chậm lên 20 giây thì còn 2,5 lượt mỗi giây. Cả 50 kết nối đứng chờ, trang đăng nhập không liên quan cũng hết chỗ.

Chậm nguy hiểm hơn chết hẳn. Chết thì báo lỗi ngay, chậm thì giữ chỗ.

## Cách làm

```flow
API -> *Cầu dao đóng -> Đối tác | Bình thường: gọi, chờ tối đa 2 giây
API -> *Cầu dao mở -> Giá đã lưu | Lỗi quá nhiều: ngừng gọi 30 giây, dùng giá cũ
API -> *Cầu dao hé -> Đối tác | Hết 30 giây: cho vài lượt đi thử
```

Làm theo thứ tự này, mỗi bước đều có ích riêng:

1. **Thời gian chờ.** Nhiều thư viện mặc định chờ rất lâu hoặc chờ mãi. Đặt 2 giây.
2. **Vách ngăn.** Đối tác này chỉ được dùng tối đa 10 kết nối. Có chết cũng chỉ mất 10.
3. **Cầu dao.** Quá nửa số lượt gọi lỗi thì ngừng gọi một lúc, đỡ giữ chỗ và cho họ hồi lại.
4. **Phương án thay thế.** Dùng giá đã lưu và ghi rõ "giá lúc 9:05". Không có gì thay thế thì báo lỗi rõ ràng.

## Được và mất

| Được | Mất |
| --- | --- |
| Lỗi của họ không lan sang mình | Phải chỉnh ngưỡng theo số liệu thật |
| Khách nhận câu trả lời nhanh | Có lúc ngừng gọi dù họ đã khỏe |
| Đối tác có thời gian hồi | Cần dữ liệu thay thế chấp nhận được |

## Tự kiểm tra

Chỉ được làm một việc hôm nay, chọn gì?
- [ ] Cài thư viện circuit breaker
- [x] Đặt thời gian chờ ngắn cho mọi lời gọi ra ngoài
- [ ] Tăng số kết nối lên 500
> Thiếu thời gian chờ thì cầu dao cũng không biết lúc nào là lỗi. Tăng kết nối chỉ làm sập muộn hơn một chút.

## Đọc thêm

- [Circuit Breaker](https://martinfowler.com/bliki/CircuitBreaker.html), Martin Fowler
- [Timeouts, retries and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/), AWS
