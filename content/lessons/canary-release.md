---
title: Bản mới lỗi, 100% khách cùng thấy
track: ops
order: 3
pattern: Canary, blue-green, rolling
level: Trung cấp
scenario: Test xanh hết. Lên production, trang thanh toán trắng với khách dùng iPhone cũ. Tất cả họ, cùng một lúc.
symptom: Bản lỗi tới tay mọi khách trước khi mình kịp biết
decision: Cho 5% khách dùng trước, so số liệu với bản cũ, ổn thì mới mở rộng.
---

## Chuyện gì xảy ra

Môi trường thử không có iPhone cũ, không có dữ liệu từ năm 2019, không có khách bấm nút Back giữa lúc thanh toán. Production luôn có thứ bạn chưa nghĩ tới. Vậy câu hỏi là: khi nó hỏng thì bao nhiêu người dính?

## Cách làm

| Cách | Làm gì | Lùi lại |
| --- | --- | --- |
| Rolling | Thay từng bản một | Chạy lại từ đầu, vài phút |
| Blue-green | Dựng đủ bộ mới, chuyển đường một lần | Chuyển ngược lại, vài giây |
| Canary | 5%, rồi 25%, rồi 100% | Đưa về 0%, vài giây |

```flow
Bản mới: 5% khách -> *So với bản cũ trong 15 phút -> 25% -> 100%
*Lỗi cao hơn bản cũ -> Về 0% -> Tìm nguyên nhân
```

**So với bản cũ cùng lúc đó**, đừng so với hôm qua. Hôm nay khuyến mãi thì mọi số đều khác hôm qua.

**Nhìn cả số của việc kinh doanh.** Tỉ lệ lỗi vẫn đẹp, mà số đơn hoàn tất của nhóm 5% tụt một nửa, thì nút mua đang bị che ở đâu đó.

**5% có đủ không?** Mỗi phút có 20 đơn thì 5% là một đơn, 15 phút là 15 đơn. Ít quá thì chưa kết luận được. Ít khách thì để lâu hơn hoặc bắt đầu từ phần lớn hơn.

**Hai bản chạy cùng lúc** nghĩa là database phải hợp với cả hai. Đổi bảng theo kiểu [mở rộng rồi thu hẹp](zero-downtime-migration.md). Và giữ một khách ở yên một bản, đừng để họ nhảy qua nhảy lại.

Đội nhỏ thì rolling cùng với health check đúng là khởi đầu tốt. Thêm canary khi một bản lỗi bắt đầu tốn nhiều tiền.

## Được và mất

| Được | Mất |
| --- | --- |
| Lỗi chỉ chạm vài phần trăm khách | Mỗi lần lên mất lâu hơn |
| Lùi lại trong vài giây | Phải có số liệu tốt để so |

## Tự kiểm tra

Nhóm 5% có tỉ lệ lỗi y như bản cũ, nhưng số đơn hoàn tất thấp hơn 40%. Làm gì?
- [ ] Mở tiếp, vì không có lỗi
- [ ] Chờ thêm một ngày
- [x] Đưa về 0% và xem trang thanh toán
> Không có lỗi trong log không có nghĩa là khách dùng được. Một nút bị che không sinh ra dòng log nào.

## Đọc thêm

- [Canarying Releases](https://sre.google/workbook/canarying-releases/), Google SRE
