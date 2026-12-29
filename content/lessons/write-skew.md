---
title: Hai người cùng đặt được một phòng họp
track: data
order: 5
pattern: Ràng buộc trong database
level: Nâng cao
scenario: Code đã kiểm tra phòng trống trước khi lưu, vậy mà sáng thứ Hai vẫn có hai nhóm đứng trước cửa.
symptom: Kiểm tra rồi mà dữ liệu vẫn trùng
decision: Để database giữ luật bằng ràng buộc, đừng chỉ kiểm tra trong code.
---

## Chuyện gì xảy ra

An và Bình bấm đặt cùng lúc. Cả hai cùng hỏi "phòng trống không?", cùng nhận "trống", rồi cùng lưu. Code đúng cả hai lần, kết quả thì sai.

Bọc trong transaction vẫn chưa đủ. Mức mặc định của PostgreSQL là Read Committed. Lên Repeatable Read cũng không chặn được, vì hai bên ghi hai dòng khác nhau.

## Cách làm

Luật "một phòng không có hai lịch chồng giờ" viết thẳng vào bảng:

```
CREATE EXTENSION btree_gist;

ALTER TABLE bookings ADD CONSTRAINT khong_trung_gio
EXCLUDE USING gist (room_id WITH =, during WITH &&);
```

```flow
An -> API -> *Postgres | Lưu trước, thành công
Bình -> API -> *Postgres | Lưu sau, bị từ chối, mời chọn giờ khác
```

Chọn công cụ theo loại luật:

- **Không được trùng một giá trị:** `UNIQUE`.
- **Không được chồng khoảng:** `EXCLUDE` như trên.
- **Trừ số lượng:** một câu lệnh có điều kiện, `UPDATE items SET stock = stock - 1 WHERE id = 7 AND stock > 0`, rồi xem có dòng nào được sửa không.
- **Luật phức tạp hơn:** dùng mức `SERIALIZABLE` và thử lại khi database báo xung đột (mã `40001`).

## Được và mất

| Được | Mất |
| --- | --- |
| Đúng kể cả khi chạy nhiều máy chủ | Phải dịch lỗi database thành câu dễ hiểu |
| Script nhập tay cũng không phá được | Thêm index, ghi chậm hơn chút |
| Bớt khóa tự viết | Luật phức tạp khó diễn đạt bằng ràng buộc |

## Tự kiểm tra

Hàng còn 1 cái, hai người bấm mua cùng lúc. Cách nào chắc chắn không bán lố?
- [ ] Đọc tồn kho, thấy lớn hơn 0 thì trừ trong code
- [x] UPDATE có điều kiện stock > 0 rồi xem số dòng được sửa
- [ ] Kiểm tra hai lần cho chắc
> Kiểm tra và trừ nằm trong một câu lệnh, nên người thứ hai thấy số đã trừ và không sửa được dòng nào.

## Đọc thêm

- [Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html), PostgreSQL
