---
title: Đặt một đơn, chờ năm service trả lời
track: microservices
order: 4
pattern: Đồng bộ hay bất đồng bộ
level: Trung cấp
scenario: Nút "Đặt hàng" gọi lần lượt kho, giá, thanh toán, email và tích điểm. Email chậm thì khách ngồi nhìn vòng xoay.
symptom: Một service phụ chậm làm cả thao tác chính chậm theo
decision: Chỉ chờ những gì khách cần biết ngay, phần còn lại gửi qua hàng đợi.
---

## Chuyện gì xảy ra

Gọi nối tiếp thì thời gian cộng dồn, và xác suất hỏng cũng vậy. Năm service, mỗi cái chạy được 99,9%, nối đuôi nhau thì còn khoảng 99,5%. Mỗi tháng từ 43 phút chết thành gần 216 phút.

Khách không đặt được hàng chỉ vì máy chủ email nghẽn. Hai việc đó vốn không liên quan.

## Cách làm

Hỏi từng bước: nếu bước này lỗi, có nên từ chối đơn không?

```flow
Đặt hàng -> Kho giữ chỗ -> *Trả lời khách | Phải biết ngay còn hàng hay không
Đơn đã tạo ~> Email
Đơn đã tạo ~> Tích điểm | Chậm một phút không ai phàn nàn
```

| Kiểu | Dùng khi |
| --- | --- |
| Gọi và chờ | Cần câu trả lời mới đi tiếp được |
| Gửi lệnh qua hàng đợi | Muốn đúng một nơi làm việc này, lúc nào xong cũng được |
| Phát sự kiện | Chuyện đã xảy ra, ai quan tâm thì tự nghe |

Lệnh và sự kiện khác nhau ở chỗ ai biết ai. "Gửi email này đi" thì người gửi biết người nhận. "Đơn 123 đã tạo" thì không, nên thêm bộ phận nghe thứ ba không phải sửa phần đặt hàng.

Đẩy ra hàng đợi rồi thì phải lo hai việc: sự kiện không được mất ([outbox](outbox.md)), và xử lý hai lần cũng không sao ([khóa chống trùng](payments-retry.md)).

## Được và mất

| Được | Mất |
| --- | --- |
| Trả lời nhanh, ít phụ thuộc | Kết quả tới sau, giao diện phải thể hiện "đang xử lý" |
| Bên nhận chết một lúc cũng không sao | Lần theo một đơn khó hơn |
| Thêm bên nghe không sửa bên gửi | Thêm một hàng đợi phải trông |

## Tự kiểm tra

Bước nào nên gọi và chờ khi đặt hàng?
- [x] Kiểm tra và giữ hàng trong kho
- [ ] Gửi email xác nhận
- [ ] Cập nhật bảng xếp hạng sản phẩm
> Hết hàng thì phải báo khách ngay. Hai việc kia chậm vài phút vẫn ổn.

## Đọc thêm

- [Asynchronous messaging options](https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/messaging), Microsoft
