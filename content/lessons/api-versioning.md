---
title: App cũ trên máy khách không chịu cập nhật
track: microservices
order: 11
pattern: API versioning
level: Trung cấp
scenario: API đổi cách trả địa chỉ. Web chạy tốt, còn 18% khách dùng app cũ thì trắng màn hình.
symptom: Đổi API là app cũ hỏng
decision: Đổi theo kiểu cộng thêm là chính. Phá vỡ thì mở phiên bản mới, đo lượt dùng bản cũ rồi mới tắt.
---

## Chuyện gì xảy ra

Web thì deploy xong là ai cũng dùng bản mới. App điện thoại thì không: có người cả năm không cập nhật. Đối tác nối API của bạn còn chậm hơn.

## Cách làm

Phần lớn thay đổi không cần phiên bản mới:

- Thêm trường mới. Bên gọi phải bỏ qua trường lạ, hãy ghi điều đó vào tài liệu.
- Thêm tham số không bắt buộc, có giá trị mặc định giống như cũ.
- Thêm địa chỉ API mới cạnh cái cũ.

Bắt buộc phải phá thì chạy song song:

```flow
App cũ -> /v1/orders -> *Lớp chuyển đổi -> Code hiện tại
App mới -> /v2/orders -> Code hiện tại | Chỉ có một bản logic, v1 là lớp vỏ
```

Giữ hai bản logic riêng thì sửa lỗi hai lần và sẽ có lần quên. Cho `v1` gọi vào code hiện tại rồi đổi lại hình dạng kết quả.

**Tắt bản cũ cho êm:**

1. Đếm lượt gọi `v1`, chia theo từng ứng dụng và phiên bản app.
2. Báo ngày tắt, thêm header `Sunset` vào câu trả lời.
3. Trước ngày tắt, thử tắt 15 phút để người còn dùng tự lộ ra.
4. Tắt khi lượt gọi gần bằng 0, trả mã 410 kèm link hướng dẫn.

Với app di động, làm sẵn màn hình "vui lòng cập nhật" ngay từ bản đầu tiên. Không có nó thì sau này không có cách nào nói chuyện với bản cũ.

## Được và mất

| Được | Mất |
| --- | --- |
| Khách cũ không bị bỏ lại | Lớp chuyển đổi phải nuôi vài tháng |
| Biết chính xác khi nào tắt được | Phải đo lượt gọi theo phiên bản |

## Tự kiểm tra

Muốn thêm số điện thoại phụ vào API khách hàng. Làm gì?
- [x] Thêm trường mới vào API hiện tại
- [ ] Mở v2
- [ ] Đổi trường `phone` thành danh sách
> Thêm trường không làm hỏng ai. Đổi `phone` từ chuỗi thành danh sách thì app cũ đọc không ra.

## Đọc thêm

- [RFC 8594: header Sunset](https://datatracker.ietf.org/doc/html/rfc8594)
- [API design guide: Compatibility](https://google.aip.dev/180), Google
