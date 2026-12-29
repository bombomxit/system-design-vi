---
title: Đổi tên một cột, trang chết 10 phút
track: ops
order: 5
pattern: Migration không downtime
level: Trung cấp
scenario: Migration đổi cột phone thành phone_number chạy xong, bản code cũ vẫn đang phục vụ khách thì lỗi hàng loạt.
symptom: Deploy kèm đổi bảng làm trang lỗi
decision: Thêm cái mới, chuyển dần, rồi mới xóa cái cũ, mỗi bước là một lần deploy riêng.
---

## Chuyện gì xảy ra

Lúc deploy, bản cũ và bản mới chạy cùng nhau trong vài phút. Đổi tên cột thì một trong hai chắc chắn hỏng. Muốn quay về bản cũ cũng không được, vì cột cũ đã mất.

## Cách làm

```flow
Thêm cột mới -> Ghi cả hai -> Chép dữ liệu cũ -> *Đọc cột mới -> Xóa cột cũ | Dừng ở bước nào cũng vẫn chạy
```

1. Thêm `phone_number`, cho phép rỗng. Bản cũ không biết và không sao.
2. Deploy code ghi cả hai cột.
3. Chép dữ liệu cũ theo lô vài nghìn dòng, nghỉ giữa các lô.
4. Deploy code đọc cột mới. Theo dõi vài ngày.
5. Bỏ code ghi cột cũ, rồi mới xóa cột.

Với PostgreSQL, để ý khóa bảng:

- Đặt `SET lock_timeout = '3s'` trước khi sửa bảng. Không lấy được khóa thì thôi, thử lại sau. Để nó chờ là mọi truy vấn sau cũng xếp hàng theo.
- Tạo index bằng `CONCURRENTLY`.
- Thêm cột có giá trị mặc định cố định thì nhanh từ PostgreSQL 11, bản cũ hơn phải viết lại cả bảng.

## Được và mất

| Được | Mất |
| --- | --- |
| Khách không thấy gì | Một việc nhỏ thành vài lần deploy |
| Luôn quay lại được | Có lúc hai cột cùng tồn tại |
| Mỗi bước nhỏ, dễ kiểm tra | Phải nhớ dọn bước cuối |

## Tự kiểm tra

Khi nào được xóa cột cũ?
- [ ] Ngay trong migration thêm cột mới
- [ ] Khi đã chép xong dữ liệu
- [x] Khi không còn bản code nào đọc hay ghi nó
> Chép xong dữ liệu mà bản cũ còn chạy thì xóa cột vẫn gây lỗi.

## Đọc thêm

- [Parallel Change](https://martinfowler.com/bliki/ParallelChange.html), Martin Fowler
