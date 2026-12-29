---
title: Cắt service ở đâu cho khỏi dính nhau
track: microservices
order: 1
pattern: Bounded context
level: Trung cấp
scenario: Bán hàng, kho và chăm sóc khách đều dùng chung bảng khách hàng, sửa một cột là cả ba nhóm phải họp.
symptom: Sửa một chỗ, ba nhóm phải họp
decision: Cắt theo nghĩa của từ trong từng nghiệp vụ, mỗi bên giữ dữ liệu của mình.
---

## Chuyện gì xảy ra

Cùng một chữ "khách hàng", mỗi nhóm hiểu một kiểu. Bán hàng cần hạn mức và người phụ trách. Kho chỉ cần địa chỉ giao. Chăm sóc khách cần lịch sử phàn nàn. Gộp hết vào một bảng 80 cột thì ai cũng phải biết chuyện của người khác.

Cắt theo tầng kỹ thuật còn tệ hơn: service giao diện, service logic, service dữ liệu. Tính năng nào cũng đi qua cả ba.

## Cách làm

Ngồi với người làm nghiệp vụ và nghe họ nói. Chỗ nào một từ đổi nghĩa, chỗ đó là đường cắt. Mỗi bên giữ bản khách hàng của mình, chỉ chung một mã.

```flow
Bán hàng -> Khách: hạn mức, phụ trách
Kho -> Khách: địa chỉ giao
Bán hàng ~> *Khách đổi địa chỉ ~> Kho | Báo cho nhau bằng sự kiện, không đọc bảng của nhau
```

Thử đường cắt bằng ba yêu cầu gần nhất của khách. Nếu phần lớn chỉ sửa một service thì cắt đúng. Nếu yêu cầu nào cũng đụng ba service thì nên gộp lại.

## Được và mất

| Được | Mất |
| --- | --- |
| Mỗi nhóm sửa bảng của mình, khỏi xin phép | Dữ liệu lặp lại ở vài nơi |
| Model nhỏ, dễ hiểu | Bản sao có lúc cũ vài giây |
| Tách ra deploy riêng được | Phải thống nhất nội dung sự kiện |

## Tự kiểm tra

Cách nào kiểm tra ranh giới service tốt nhất?
- [ ] Đếm số dòng code mỗi service
- [x] Xem các yêu cầu gần đây phải sửa bao nhiêu service
- [ ] Mỗi bảng database là một service
> Ranh giới tốt giữ thay đổi nằm gọn một chỗ. Kích thước chỉ là hệ quả.

## Đọc thêm

- [Bounded Context](https://martinfowler.com/bliki/BoundedContext.html), Martin Fowler
