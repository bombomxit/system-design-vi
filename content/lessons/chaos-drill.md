---
title: Có máy dự phòng, tới lúc cần thì không chạy
track: reliability
order: 8
pattern: Chaos engineering
level: Nâng cao
scenario: Redis dự phòng cài từ năm ngoái. Hôm Redis chính chết, mới biết ứng dụng không hề nối tới bản dự phòng.
symptom: Có phương án dự phòng nhưng chưa ai thử
decision: Chủ động tắt từng thứ, trong giờ làm việc, khi mọi người đang ngồi sẵn.
---

## Chuyện gì xảy ra

Đường dự phòng là đoạn code ít chạy nhất hệ thống, nên cũng hay hỏng nhất. Nếu không thử thì lần đầu nó chạy sẽ là lúc 2 giờ sáng.

## Cách làm

Làm như thí nghiệm, đừng phá cho vui.

```flow
Đoán trước -> Tắt một thứ, phạm vi nhỏ -> *So với điều đã đoán -> Sửa chỗ sai
```

1. **Viết ra điều mình tin.** "Redis chết thì trang chậm hơn, nhưng vẫn đặt hàng được."
2. **Chọn thước đo của khách**, ví dụ số đơn mỗi phút.
3. **Chuẩn bị nút dừng.** Số đơn tụt quá 5% thì bật lại ngay.
4. **Làm ở môi trường thử trước**, rồi mới tới production với một phần nhỏ người dùng.
5. **Ghi lại chỗ bất ngờ** và sửa. Tháng sau thử lại.

Danh sách nên thử, từ dễ tới khó:

- Tắt một bản của ứng dụng.
- Tắt Redis.
- Cho đối tác trả lời chậm 10 giây. Chậm thường nguy hiểm hơn chết hẳn.
- Làm đầy ổ đĩa.
- Chuyển database sang máy phụ.
- Người giữ mật khẩu đang đi nghỉ và không nghe máy.

Mục cuối thử con người, và hay lòi ra nhiều thứ nhất: tài liệu cũ, quyền truy cập thiếu, chỉ một người biết cách làm.

Chưa có giám sát thì khoan làm. Tắt một thứ mà không đo được ảnh hưởng thì chỉ là tự gây sự cố.

## Được và mất

| Được | Mất |
| --- | --- |
| Hỏng lúc mọi người đang tỉnh | Có rủi ro thật, phải xin phép trước |
| Người mới biết xử lý sự cố | Tốn một buổi mỗi tháng |

## Tự kiểm tra

Lần đầu diễn tập, nên chọn lúc nào?
- [ ] Nửa đêm, vì ít khách
- [x] Sáng thứ ba, khi cả đội có mặt
- [ ] Chiều thứ sáu
> Ít khách nhưng cũng không có ai sửa. Mục đích là học, nên cần đủ người và đủ thời gian phía sau.

## Đọc thêm

- [Principles of Chaos Engineering](https://principlesofchaos.org/)
