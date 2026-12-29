---
title: Thêm một ô nhập liệu, sửa bốn tầng
track: architecture
order: 3
pattern: Kiến trúc phân lớp
level: Cơ bản
scenario: Khách muốn thêm ô "ghi chú giao hàng". Bạn sửa giao diện, controller, service, repository rồi mới tới bảng.
symptom: Thay đổi nhỏ mà tầng nào cũng phải sửa
decision: Giữ phân lớp khi hệ thống nhỏ, chuyển sang chia theo tính năng khi các nhóm bắt đầu giẫm chân nhau.
---

## Chuyện gì xảy ra

Code chia theo vai trò kỹ thuật: giao diện một thư mục, nghiệp vụ một thư mục, dữ liệu một thư mục. Ai mới vào cũng hiểu ngay. Nhưng một tính năng thì nằm rải ở cả bốn nơi.

Dấu hiệu nặng hơn là các hàm chỉ chuyển tiếp. Service nhận yêu cầu, gọi repository, trả kết quả, không thêm gì. Nếu phần lớn hàm đều như vậy thì tầng đó đang tốn công mà không giúp gì.

## Cách làm

```flow
Giao diện -> Nghiệp vụ -> Dữ liệu -> Database | Phân lớp: gọi từ trên xuống, không nhảy ngược
Đơn hàng -> *Hợp đồng công khai -> Kho | Chia theo tính năng: mỗi bên tự có đủ các lớp bên trong
```

Hai cách này không loại nhau. Chia thư mục theo tính năng trước, bên trong mỗi tính năng vẫn phân lớp:

- `orders/` có giao diện, nghiệp vụ và dữ liệu của đơn hàng.
- `inventory/` cũng vậy.
- `orders` chỉ được gọi `inventory` qua một file công khai, không chọc vào bảng của nó.

Lớp nghiệp vụ không nên biết đang dùng Postgres hay HTTP. Nhờ vậy test được luật tính giá mà không cần bật database.

## Được và mất

| Được | Mất |
| --- | --- |
| Ai cũng hiểu, dựng nhanh | Tính năng bị xé ra nhiều nơi |
| Thay được database mà ít đụng nghiệp vụ | Dễ sinh hàm chỉ chuyển tiếp |
| Hợp với đội nhỏ, ứng dụng nội bộ | Deploy lúc nào cũng cả khối |

## Tự kiểm tra

Dấu hiệu nào cho thấy nên chia theo tính năng?
- [x] Hai nhóm làm hai tính năng khác nhau mà ngày nào cũng xung đột code
- [ ] Dự án có hơn 100 file
- [ ] Muốn đổi sang framework mới
> Xung đột liên tục nghĩa là ranh giới thư mục không khớp với cách mọi người làm việc. Số file thì không nói lên điều đó.

## Đọc thêm

- [Presentation Domain Data Layering](https://martinfowler.com/bliki/PresentationDomainDataLayering.html), Martin Fowler
