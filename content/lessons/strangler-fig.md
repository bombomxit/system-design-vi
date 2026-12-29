---
title: Thay hệ thống cũ mà không phải tắt máy
track: microservices
order: 2
pattern: Strangler fig
level: Trung cấp
scenario: Phần mềm mười năm tuổi vẫn nuôi cả công ty, sếp muốn viết lại từ đầu trong sáu tháng.
symptom: Muốn viết lại hệ thống cũ từ đầu
decision: Đặt một lớp chuyển hướng phía trước, chuyển từng đường một và luôn quay lại được.
---

## Chuyện gì xảy ra

Viết lại từ đầu nghĩa là chạy đua với chính mình. Hệ thống cũ vẫn phải sửa lỗi và thêm tính năng, nên bản mới đuổi mãi không kịp. Đến ngày chuyển, mọi rủi ro dồn vào một đêm.

Hệ thống cũ còn chứa nhiều luật không ai viết ra. Bạn chỉ biết khi khách gọi điện.

## Cách làm

Đặt proxy trước hệ thống cũ. Ban đầu nó chuyển nguyên mọi thứ. Sau đó chuyển từng đường sang bản mới.

```flow
Người dùng -> *Proxy -> Hệ thống cũ | Tuần 1: chưa đổi gì
Người dùng -> *Proxy -> Báo cáo mới | Tuần 4: /bao-cao sang bản mới
```

1. Chọn phần ít rủi ro mà có người dùng thật, như trang báo cáo chỉ đọc.
2. Cho bản mới chạy song song, so kết quả hai bên trước khi trả cho khách.
3. Chuyển 5% người dùng, rồi 50%, rồi tất cả. Có lỗi thì trỏ proxy về bản cũ.
4. Xóa code cũ của phần đó. Bỏ bước này thì bạn nuôi hai hệ thống mãi.

Khó nhất là dữ liệu. Mỗi loại dữ liệu chỉ nên có một bên được ghi tại một thời điểm.

## Được và mất

| Được | Mất |
| --- | --- |
| Có kết quả sau vài tuần | Nuôi hai hệ thống trong một thời gian |
| Lỗi thì quay lại trong vài phút | Thêm một lớp proxy phải trông |
| Học dần các luật ngầm | Cần kỷ luật để xóa phần cũ |

## Tự kiểm tra

Nên chuyển phần nào sang hệ thống mới trước?
- [ ] Phần thanh toán, vì quan trọng nhất
- [x] Trang báo cáo chỉ đọc, có người dùng thật
- [ ] Trang không ai dùng nữa
> Phần chỉ đọc dễ quay lại, còn người dùng thật thì cho bạn phản hồi thật.

## Đọc thêm

- [Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html), Martin Fowler
