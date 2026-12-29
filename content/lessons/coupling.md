---
title: Sửa một dòng, vỡ năm chỗ
track: architecture
order: 4
pattern: Coupling và cohesion
level: Trung cấp
scenario: Đổi mã trạng thái đơn từ 3 thành 4 cho gọn. Hôm sau báo cáo sai, app di động trắng màn hình.
symptom: Sửa chỗ này lại hỏng chỗ chẳng liên quan
decision: Phụ thuộc vào tên thay vì ý nghĩa ngầm, và để những thứ hay đổi cùng nhau nằm cạnh nhau.
---

## Chuyện gì xảy ra

Số 3 nghĩa là "đang giao". Điều đó không viết ở đâu cả, nhưng năm nơi cùng biết. Đây là loại phụ thuộc khó thấy nhất: hai đoạn code không gọi nhau, mà đổi một bên thì bên kia sai.

Dính nhau (coupling) không xấu, phần mềm nào cũng có. Cái cần tránh là dính **chặt** mà ở **xa** nhau.

## Cách làm

Xem hai bên đang cùng biết điều gì, từ nhẹ tới nặng:

```flow
Cùng biết tên -> Cùng biết ý nghĩa -> Cùng biết thứ tự gọi -> *Cùng biết lúc chạy
```

- **Tên:** gọi `order.status`. Đổi tên thì trình biên dịch báo ngay.
- **Ý nghĩa:** ai cũng tự hiểu `3` là đang giao. Thay bằng `OrderStatus.Shipping` là hạ xuống mức tên.
- **Thứ tự:** phải gọi `init()` trước `send()`. Gộp lại thành một hàm.
- **Lúc chạy:** hai service phải cùng sống thì mới xong việc. Nặng nhất, và chỉ lộ ra khi có sự cố.

Trong cùng một file, dính ý nghĩa còn chịu được. Giữa hai service thì phải viết thành hợp đồng rõ ràng.

Còn cohesion là chuyện ngược lại: những thứ đổi cùng nhau thì nên ở cùng nhau. Mở lịch sử git, nếu hai file ở hai service luôn được sửa trong cùng một ngày thì chúng nên về một nhà.

## Được và mất

| Được | Mất |
| --- | --- |
| Đoán được sửa ở đây thì hỏng ở đâu | Phải viết thêm kiểu dữ liệu và hợp đồng |
| Lỗi hiện lúc build, không phải lúc khách dùng | Tách quá tay thì code vòng vèo |

## Tự kiểm tra

Hai service cùng hiểu ngầm rằng số 3 là "đang giao". Sửa thế nào?
- [x] Đưa tên trạng thái vào hợp đồng API, hai bên dùng chung tên đó
- [ ] Ghi chú vào wiki
- [ ] Cho hai service đọc chung một bảng trạng thái
> Tên nằm trong hợp đồng thì máy kiểm tra được. Wiki thì không ai đọc lúc sửa code, còn chung bảng chỉ làm hai bên dính chặt hơn.

## Đọc thêm

- [Connascence](https://connascence.io/), phân loại các kiểu phụ thuộc
