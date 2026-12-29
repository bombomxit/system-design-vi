---
title: Vừa đổi tên xong, tải lại thấy tên cũ
track: data
order: 3
pattern: Đọc lại thứ mình vừa ghi
level: Trung cấp
scenario: Người dùng sửa hồ sơ, bấm lưu, trang tải lại hiện tên cũ nên họ bấm lưu thêm ba lần.
symptom: Lưu xong tải lại vẫn thấy dữ liệu cũ
decision: Cho người vừa ghi đọc từ máy chính trong ít giây, người khác vẫn đọc bản sao.
---

## Chuyện gì xảy ra

Máy chính nhận lượt ghi rồi chép sang bản sao. Bình thường chỉ trễ vài mili giây. Khi có câu báo cáo nặng hoặc đợt nhập dữ liệu lớn, độ trễ có thể lên nhiều giây. Người dùng ghi vào máy chính, rồi đọc trúng bản sao chưa kịp cập nhật.

## Cách làm

```flow
Người vừa ghi -> API -> *Máy chính | Trong 10 giây sau khi ghi
Người khác -> API -> Bản sao | Chậm vài giây cũng không sao
Máy chính ~> Bản sao | Chép nền, có độ trễ
```

- Ghi thời điểm vừa sửa vào session hoặc cookie. Còn trong 10 giây thì đọc máy chính.
- Chặt chẽ hơn: nhớ vị trí ghi (LSN trong PostgreSQL), chỉ đọc bản sao đã chép tới đó.
- Đo độ trễ và tự rút bản sao quá chậm khỏi danh sách đọc.

**Lúc máy chính chết** cũng do độ trễ này mà mất dữ liệu. Chép nền nghĩa là vài giao dịch cuối có thể chưa sang bản sao. Dữ liệu tiền bạc nên cân nhắc chép đồng bộ, đổi lại mỗi lượt ghi chậm hơn.

## Được và mất

| Được | Mất |
| --- | --- |
| Đọc được nhiều hơn một máy chịu nổi | Phải nghĩ xem chỗ nào được đọc cũ |
| Có sẵn máy thay thế | Chuyển máy có thể mất giao dịch cuối |
| Báo cáo nặng không đụng máy chính | Báo cáo nặng làm bản sao trễ thêm |

## Tự kiểm tra

Trang nào bắt buộc đọc từ máy chính?
- [ ] Danh sách bài viết nổi bật
- [x] Số dư ngay trước khi trừ tiền
- [ ] Biểu đồ doanh thu tháng trước
> Quyết định tiền bạc dựa trên số cũ là sai thật. Hai trang kia chậm vài giây không ai để ý.

## Đọc thêm

- [Hot Standby](https://www.postgresql.org/docs/current/hot-standby.html), PostgreSQL
- [Designing Data-Intensive Applications](https://dataintensive.net/), Martin Kleppmann
