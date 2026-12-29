---
title: Đã có index mà truy vấn vẫn mất 4 giây
track: data
order: 2
pattern: Index trong Postgres
level: Trung cấp
scenario: Bảng đơn hàng 20 triệu dòng, cột nào cũng có index riêng mà trang danh sách vẫn chậm.
symptom: Truy vấn chậm dù đã có index
decision: Tạo index theo đúng hình dạng câu truy vấn, rồi xem kế hoạch chạy để chắc nó được dùng.
---

## Chuyện gì xảy ra

```
SELECT * FROM orders
WHERE shop_id = 42
ORDER BY created_at DESC LIMIT 20;
```

Có index riêng cho `shop_id`: database tìm ra 300.000 đơn của shop, sắp xếp hết, rồi lấy 20 đơn. Có index riêng cho `created_at`: nó đi từ đơn mới nhất và bỏ qua đơn của shop khác, lâu hay nhanh là do may mắn.

## Cách làm

Một index cho đúng câu hỏi đó, cột so sánh bằng đứng trước, cột sắp xếp đứng sau:

```
CREATE INDEX CONCURRENTLY orders_shop_moi_nhat
ON orders (shop_id, created_at DESC);
```

```flow
Truy vấn -> *Index (shop_id, created_at) -> 20 dòng | Nhảy tới shop 42, lấy 20 dòng đầu, xong
```

Xem database làm gì thật bằng `EXPLAIN (ANALYZE, BUFFERS)`. Lệnh này chạy câu truy vấn thật, nên với `UPDATE` hay `DELETE` phải bọc trong transaction rồi `ROLLBACK`.

Đọc kết quả, tìm ba thứ:

- `Seq Scan` trên bảng lớn mà chỉ lấy vài dòng.
- `Rows Removed by Filter` rất to: đọc nhiều, bỏ gần hết.
- Số dòng ước tính lệch xa số thật: chạy `ANALYZE` cho bảng.

`CONCURRENTLY` giúp không chặn lượt ghi, nhưng không chạy được trong transaction. Nếu nó lỗi giữa chừng, xóa index hỏng rồi tạo lại.

## Được và mất

| Được | Mất |
| --- | --- |
| Đọc nhanh hơn rất nhiều | Mỗi index làm lượt ghi chậm thêm |
| Không cần cache cho câu này | Tốn đĩa và bộ nhớ |
| Một index nhiều cột thay được index lẻ cột đầu | Đổi câu truy vấn có thể phải đổi index |

## Tự kiểm tra

Câu lọc theo shop_id và sắp xếp theo created_at nên dùng index nào?
- [ ] Hai index riêng cho hai cột
- [x] Một index (shop_id, created_at)
- [ ] Một index (created_at, shop_id)
> Cột so sánh bằng đứng trước thì các dòng của một shop nằm liền nhau và đã sắp sẵn theo ngày.

## Đọc thêm

- [Multicolumn Indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html), PostgreSQL
- [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html), PostgreSQL
