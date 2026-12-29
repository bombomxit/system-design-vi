---
title: Mỗi service tự viết cách thử lại một kiểu
track: microservices
order: 13
pattern: Sidecar và service mesh
level: Nâng cao
scenario: 40 service, bốn ngôn ngữ. Chỗ thử lại ba lần, chỗ thử mãi, chỗ không có hạn chờ. Muốn bật mã hóa thì phải sửa cả 40.
symptom: Cùng một việc hạ tầng phải làm lại trong từng service
decision: Đẩy việc mạng ra proxy đi kèm. Chỉ dùng khi số service và số ngôn ngữ đã nhiều.
---

## Chuyện gì xảy ra

Hạn chờ, thử lại, mã hóa, đo độ trễ: service nào cũng cần, và mỗi nhóm viết một kiểu. Thư viện chung giải quyết được nếu cả công ty dùng một ngôn ngữ. Có bốn ngôn ngữ thì phải viết bốn thư viện và giữ chúng giống nhau.

## Cách làm

Đặt một proxy nhỏ cạnh mỗi service. Mọi lời gọi ra vào đều qua nó.

```flow
Đơn hàng -> *Proxy -> *Proxy -> Thanh toán | Hai proxy lo mã hóa, hạn chờ, đo đạc
Bảng điều khiển ~> *Proxy | Đổi luật một chỗ, mọi proxy nhận
```

Code gọi như bình thường và không biết có proxy ở giữa. Vài bản mới gộp proxy về mức máy chủ thay vì mỗi service một cái, để đỡ tốn bộ nhớ.

**Khoan hãy dùng nếu:**

- Dưới khoảng mười service, hoặc chỉ có một ngôn ngữ. Một thư viện chung rẻ hơn nhiều.
- Chưa ai trong đội vững Kubernetes. Mesh hỏng thì mọi lời gọi cùng hỏng.
- Bạn chỉ cần một thứ, ví dụ mã hóa nội bộ. Có cách nhẹ hơn.

**Mesh không thay được phần nghiệp vụ.** Nó thử lại lời gọi trừ tiền mà không biết lần trước đã trừ hay chưa. [Khóa chống trùng](payments-retry.md) vẫn phải nằm trong code. Và đừng cho cả mesh lẫn code cùng thử lại ba lần, vì sẽ thành chín.

## Được và mất

| Được | Mất |
| --- | --- |
| Một luật mạng cho mọi ngôn ngữ | Thêm bộ nhớ, thêm vài mili giây mỗi chặng |
| Mã hóa và đo đạc có sẵn | Thêm một hệ thống phức tạp phải học |
| Đổi luật không cần build lại | Lỗi khó đoán: tại code hay tại proxy? |

## Tự kiểm tra

Năm service, đều viết bằng TypeScript, muốn thống nhất cách thử lại. Chọn gì?
- [ ] Cài service mesh
- [x] Viết một thư viện gọi HTTP dùng chung
- [ ] Để mỗi service tự lo
> Một ngôn ngữ thì thư viện chung xong trong một ngày. Mesh giải bài toán bạn chưa có.

## Đọc thêm

- [What is Istio?](https://istio.io/latest/docs/overview/what-is-istio/), Istio
- [Sidecar pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/sidecar), Microsoft
