---
title: Cả đội cãi nhau nên dùng kiến trúc nào
track: architecture
order: 8
pattern: Chọn kiểu kiến trúc
level: Trung cấp
scenario: Người thích microservices, người đòi event-driven, người bảo cứ monolith. Họp ba buổi chưa xong.
symptom: Tranh luận kiến trúc theo sở thích, không ai thuyết phục được ai
decision: Bắt đầu từ ba đặc tính quan trọng nhất và sức của đội, rồi chọn kiểu đơn giản nhất đáp ứng được.
---

## Chuyện gì xảy ra

Ai cũng có lý, vì mỗi người đang nghĩ tới một vấn đề khác nhau. Không kiểu nào tốt nhất. Mỗi kiểu mạnh vài thứ và đòi trả giá ở vài thứ khác.

## Cách làm

Trả lời ba câu, theo đúng thứ tự này:

```flow
Cần tốt nhất điều gì? -> Các phần có cần khác nhau không? -> *Đội trông nổi mấy thứ?
```

Câu thứ hai hay bị bỏ qua. Nếu cả hệ thống cần cùng một mức tải và cùng một mức an toàn thì một khối là đủ. Chỉ khi phần thanh toán cần khác hẳn phần xem hàng thì mới có lý do tách.

| Kiểu | Hợp khi | Coi chừng |
| --- | --- | --- |
| Phân lớp | Ứng dụng nội bộ, đội nhỏ | Mỗi tính năng đụng mọi lớp |
| Modular monolith | Nghiệp vụ nhiều mảng, một đội | Ranh giới mòn dần nếu không có máy kiểm tra |
| [Plugin](plugin-architecture.md) | Mỗi khách một biến thể | Hợp đồng phải giữ rất lâu |
| [Service-based](service-based.md) | Vài nhóm, muốn deploy riêng | Chung database |
| Hướng sự kiện | Nhiều việc chạy sau, tải lên xuống | Khó lần theo và khó thử |
| Microservices | Nhiều nhóm, mỗi nhóm một nhịp | Cần nền tảng vận hành tốt |
| [Space-based](space-based.md) | Tải dồn cục cực lớn | Phức tạp nhất |

Chọn xong thì viết lại lý do bằng một [ADR](decision-record.md), kể cả những kiểu đã loại.

## Được và mất

| Được | Mất |
| --- | --- |
| Cãi nhau về yêu cầu, không về sở thích | Phải bắt người làm nghiệp vụ chọn ưu tiên |
| Có mốc để biết khi nào nên đổi | Kiểu đơn giản sẽ có lúc chật |

## Tự kiểm tra

Đội năm người, một sản phẩm mới, chưa có khách. Chọn gì?
- [ ] Microservices, để sau này khỏi phải tách
- [x] Modular monolith, giữ ranh giới rõ
- [ ] Hướng sự kiện, vì co giãn tốt
> Lúc này thứ hay đổi nhất là nghiệp vụ. Đổi ranh giới trong một khối thì rẻ, đổi giữa các service thì đắt.

## Đọc thêm

- [Architecture styles](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/), Microsoft
