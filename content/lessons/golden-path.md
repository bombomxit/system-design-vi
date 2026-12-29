---
title: Tạo một service mới mất ba tuần
track: ops
order: 8
pattern: Platform và golden path
level: Nâng cao
scenario: Muốn có service mới thì xin repo, xin CI, xin domain, xin database, xin dashboard. Năm phiếu cho năm người.
symptom: Mỗi nhóm một kiểu CI, một kiểu log, một kiểu deploy
decision: Làm sẵn một đường đi tốt và dễ tới mức mọi người tự chọn nó.
---

## Chuyện gì xảy ra

Nhóm nào cũng tự dựng pipeline, và mỗi nhóm hỏng một kiểu. Người trực mở service lạ ra thì không biết log ở đâu. Còn nhóm hạ tầng thì cả ngày trả lời phiếu.

## Cách làm

```flow
Một lệnh tạo service -> Repo có CI, log, health check -> *Deploy bản trống trong ngày đầu
```

Đường đi có sẵn nên gồm:

- Mẫu dự án chạy được ngay, có test, có [tắt êm](graceful-shutdown.md).
- Pipeline chung. Sửa một chỗ, mọi service nhận.
- Log, số đo và [mã truy vết](distributed-tracing.md) cùng một khuôn.
- Một trang danh mục: service này của ai, trực số nào, tài liệu ở đâu.

**Đây là sản phẩm, khách là lập trình viên.** Hỏi họ mất thời gian ở đâu rồi mới làm. Đo bằng thời gian từ lúc tạo repo tới lúc có bản chạy thật.

**Khuyến khích, đừng ép.** Nhóm có lý do riêng thì được đi đường khác, và tự lo phần đó. Nhiều nhóm cùng né thì đường của bạn đang có vấn đề.

**Quy mô nào mới cần?** Dưới ba nhóm thì một repo mẫu và một trang hướng dẫn là đủ. Dựng cả một nền tảng cho tám người là làm cho vui.

Thứ gì ngoài kia đã làm tốt thì mua hoặc dùng bản mã nguồn mở. Chỉ tự viết phần nối chúng lại.

## Được và mất

| Được | Mất |
| --- | --- |
| Service mới chạy trong một ngày | Phải có người nuôi nền tảng như sản phẩm |
| Người trực mở service nào cũng quen | Mẫu cũ dần, service cũ phải nâng theo |

## Tự kiểm tra

Công ty có hai nhóm, sáu lập trình viên, bốn service. Nên làm gì?
- [ ] Lập nhóm nền tảng ba người
- [ ] Cài một cổng thông tin lập trình viên
- [x] Một repo mẫu và một trang hướng dẫn
> Sáu người hỏi nhau mất hai phút. Nền tảng đáng làm khi việc hỏi nhau bắt đầu tốn hơn việc nuôi nó.

## Đọc thêm

- [CNCF Platforms White Paper](https://tag-app-delivery.cncf.io/whitepapers/platforms/), CNCF
