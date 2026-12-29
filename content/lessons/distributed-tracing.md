---
title: Khách báo lỗi, tám service, log ở đâu?
track: reliability
order: 7
pattern: Distributed tracing
level: Trung cấp
scenario: Khách nói "lúc nãy bấm đặt hàng bị lỗi". Bạn mở tám cửa sổ log và so giờ bằng mắt.
symptom: Không ghép được log của một yêu cầu đi qua nhiều service
decision: Gắn một mã cho mỗi yêu cầu ngay từ cửa vào, và mang nó đi tới tận hàng đợi.
---

## Chuyện gì xảy ra

Mỗi service có log riêng, và log nào cũng đúng. Thứ còn thiếu là sợi dây nối chúng lại.

## Cách làm

```flow
Cửa vào: tạo mã -> Đơn hàng: ghi mã -> *Thanh toán: ghi mã -> Đối tác
Đơn hàng ~> Hàng đợi: mang theo mã ~> *Email: ghi mã
```

Có một chuẩn chung cho mã này, header `traceparent`. Dùng OpenTelemetry thì phần lớn thư viện HTTP và database tự gắn giúp, bạn gần như không phải sửa code.

Kết quả là một hình thang cho từng yêu cầu: tổng 2,4 giây, trong đó 2,1 giây nằm ở lời gọi sang đối tác. Nhìn là biết, khỏi đoán.

**Chỗ hay đứt dây nhất là hàng đợi.** Mã phải nằm trong tin nhắn, và worker phải đọc ra rồi dùng tiếp. Việc chạy theo giờ cũng cần tự tạo mã.

**Hiện mã cho khách.** Trang lỗi ghi "Mã hỗ trợ: 4bf92f35". Khách gửi mã đó, bạn dán vào ô tìm kiếm là thấy hết. Đây là phần có lợi nhanh nhất, làm trong một buổi.

**Giữ lại bao nhiêu?** Giữ hết thì tốn. Giữ ngẫu nhiên 1% thì đúng lúc cần lại không có. Cách tốt hơn là quyết định sau khi yêu cầu chạy xong: giữ mọi lượt lỗi, mọi lượt chậm, và 1% lượt bình thường.

Đừng ghi mật khẩu, token hay số thẻ vào đó. Dữ liệu này nhiều người xem được.

## Được và mất

| Được | Mất |
| --- | --- |
| Tìm ra chỗ chậm trong vài phút | Thêm một nơi lưu và trông |
| Thấy service nào thật sự gọi service nào | Sót một service là dây đứt ở đó |

## Tự kiểm tra

Dây đứt ngay sau hàng đợi. Lý do thường gặp?
- [ ] Hàng đợi chậm
- [ ] Worker dùng ngôn ngữ khác
- [x] Mã không được ghi vào tin nhắn
> Header HTTP không tự đi vào hàng đợi. Bên gửi phải chép mã vào tin, bên nhận phải lấy ra.

## Đọc thêm

- [Trace Context](https://www.w3.org/TR/trace-context/), W3C
- [OpenTelemetry: Traces](https://opentelemetry.io/docs/concepts/signals/traces/)
