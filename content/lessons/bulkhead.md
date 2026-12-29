---
title: Đối tác vận chuyển chậm, trang đăng nhập cũng chết
track: reliability
order: 4
pattern: Bulkhead (vách ngăn)
level: Trung cấp
scenario: API báo giá vận chuyển treo 30 giây mỗi lượt. Hai mươi giây sau, không ai đăng nhập được nữa.
symptom: Một phần phụ hỏng kéo cả ứng dụng
decision: Chia sẵn tài nguyên cho từng phần. Phần nào hỏng thì chỉ hết phần của nó.
---

## Chuyện gì xảy ra

Máy chủ có 200 luồng dùng chung. Mỗi giây có 10 lượt hỏi giá vận chuyển, mỗi lượt giữ một luồng 30 giây. Sau 20 giây, 200 luồng đều đang ngồi chờ đối tác. Người đăng nhập tới thì không còn ai tiếp.

Tàu thủy chia thân thành nhiều khoang cũng vì vậy: thủng một khoang thì tàu vẫn nổi.

## Cách làm

```flow
Hỏi giá vận chuyển -> *Tối đa 20 lượt cùng lúc -> Đối tác | Đầy thì trả lời ngay "chưa có giá"
Đăng nhập, đặt hàng -> 180 lượt còn lại -> Database
```

Vách ngăn đặt được ở nhiều chỗ:

- **Số lượt gọi cùng lúc** cho từng đối tác. Rẻ nhất, vài dòng code.
- **Bộ kết nối riêng.** Báo cáo dùng 5 kết nối, đặt hàng dùng 25. Báo cáo không mượn được phần kia.
- **Hàng đợi riêng** cho việc gấp và việc chậm.
- **Máy riêng** cho khách lớn, hoặc cho phần thanh toán.

Đặt số bao nhiêu? Lấy số lượt mỗi giây nhân với thời gian một lượt. 10 lượt mỗi giây, bình thường 0,5 giây, thì cần 5 chỗ. Cho 20 là đã dư gấp bốn.

Vách ngăn đi cùng hai thứ nữa: [hạn chờ](timeout-budget.md) để không ai ngồi 30 giây, và [cầu dao](circuit-breaker.md) để ngừng gọi khi đã biết bên kia hỏng.

Node.js không có 200 luồng, nhưng vẫn dính. Hàng nghìn lời hứa đang chờ giữ bộ nhớ và giữ kết nối database. Giới hạn vẫn cần.

## Được và mất

| Được | Mất |
| --- | --- |
| Phần chính sống khi phần phụ chết | Có lúc phần này đầy trong khi phần kia rảnh |
| Biết ngay phần nào đang có chuyện | Thêm vài con số phải chỉnh theo thực tế |

## Tự kiểm tra

Hết chỗ cho lượt hỏi giá vận chuyển. Làm gì với lượt tiếp theo?
- [x] Trả lời ngay là tạm chưa có giá
- [ ] Cho xếp hàng chờ tới khi có chỗ
- [ ] Mượn chỗ của phần đăng nhập
> Xếp hàng vô hạn hay mượn chỗ đều quay lại lỗi cũ. Thiếu giá vận chuyển thì khách vẫn đặt hàng được.

## Đọc thêm

- [Bulkhead pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead), Microsoft
