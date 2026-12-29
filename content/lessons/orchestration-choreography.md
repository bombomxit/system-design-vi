---
title: Đơn kẹt ở đâu, không ai trả lời được
track: microservices
order: 7
pattern: Orchestration và choreography
level: Nâng cao
scenario: Sáu service nghe sự kiện của nhau. Khách hỏi đơn đang ở đâu, phải mở sáu nơi mới ghép được câu trả lời.
symptom: Quy trình rải ra nhiều service, không thấy toàn cảnh
decision: Quy trình có thứ tự và có tiền thì cho một nơi điều phối. Việc phụ thì để các bên tự nghe.
---

## Chuyện gì xảy ra

Kiểu tự phối hợp lúc đầu rất gọn: đơn tạo xong, kho nghe, kho giữ hàng xong, thanh toán nghe. Không ai chỉ huy ai. Tới bước thứ sáu thì quy trình chỉ còn tồn tại trong đầu người viết ra nó, và không có dòng code nào mô tả trọn vẹn.

## Cách làm

```flow
Đơn đã tạo ~> Kho ~> Thanh toán ~> Giao hàng | Tự phối hợp: mỗi bên nghe bên trước
*Điều phối đơn -> Kho | Điều phối: một nơi gọi từng bước
*Điều phối đơn -> Thanh toán
*Điều phối đơn -> Giao hàng
```

| | Tự phối hợp | Điều phối |
| --- | --- | --- |
| Thêm bên nghe | Không sửa ai | Sửa nơi điều phối |
| Biết đơn đang ở đâu | Phải ghép từ nhiều nơi | Hỏi một chỗ |
| Xử lý khi hỏng giữa chừng | Mỗi bên tự lo | Viết ở một chỗ |
| Rủi ro | Vòng lặp sự kiện khó thấy | Nơi điều phối ôm hết nghiệp vụ |

Thường dùng cả hai. Giữ hàng, thu tiền, giao hàng thì điều phối. Gửi email, tích điểm, cập nhật thống kê thì nghe sự kiện.

Nơi điều phối chỉ biết **thứ tự**, không biết **cách làm**. Nó hỏi kho "giữ giúp ba cái", còn giữ thế nào là việc của kho. Nếu nó bắt đầu tính giá thì ranh giới đã lệch.

## Được và mất

| Được | Mất |
| --- | --- |
| Biết đơn kẹt ở bước nào | Thêm một thành phần phải luôn sống |
| Đường bù khi hỏng nằm một chỗ | Đổi quy trình phải qua nhóm giữ nó |

## Tự kiểm tra

Muốn tặng thêm mã giảm giá sau khi đơn hoàn tất. Đặt ở đâu?
- [ ] Thêm một bước vào nơi điều phối đơn
- [x] Một service khuyến mãi nghe sự kiện "đơn hoàn tất"
- [ ] Gọi từ service giao hàng
> Tặng mã lỗi thì đơn vẫn phải xong. Nó không thuộc quy trình chính nên không cần điều phối.

## Đọc thêm

- [Choreography pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/choreography), Microsoft
- [Saga](booking-saga.md), cách bù khi hỏng giữa chừng
