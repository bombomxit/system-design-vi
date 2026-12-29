---
title: Chọn database theo bài so sánh trên mạng
track: data
order: 14
pattern: B-tree, LSM và lưu theo cột
level: Nâng cao
scenario: Đội chọn một database vì nó nhanh nhất trong bảng xếp hạng. Bảng đó đo ghi, còn ứng dụng của bạn chủ yếu là đọc.
symptom: Không biết chọn loại database nào cho việc này
decision: Hỏi mình đọc và ghi kiểu gì, rồi chọn cách sắp dữ liệu hợp với kiểu đó.
---

## Chuyện gì xảy ra

Mọi database đều phải trả giá ở đâu đó. Sắp xếp sẵn thì đọc nhanh, ghi tốn công. Ghi bừa cho nhanh thì lúc đọc phải tìm.

## Cách làm

Có ba cách sắp dữ liệu hay gặp.

**B-tree.** Dữ liệu nằm trong các trang có thứ tự, sửa tại chỗ. Postgres và MySQL dùng cách này cho index. Tìm một dòng rất nhanh và đều.

**LSM.** Ghi vào bộ nhớ, đầy thì đổ xuống đĩa thành file đã sắp xếp, rồi trộn các file ở phía sau. Ghi nhanh, đọc có thể phải xem vài file. Cassandra và RocksDB dùng cách này.

**Theo cột.** Cả cột "số tiền" nằm liền nhau. Cộng một tỉ dòng chỉ cần đọc đúng cột đó, và nén rất tốt. ClickHouse và các kho phân tích dùng cách này. Đổi lại, sửa một dòng rất tốn.

```flow
Lấy một đơn theo mã -> *B-tree
Ghi 50.000 số đo mỗi giây -> *LSM
Tổng doanh thu theo tháng, 5 năm -> *Theo cột
```

Hỏi mình bốn câu trước khi chọn:

1. Một lần đọc lấy vài dòng hay vài triệu dòng?
2. Đọc và ghi, bên nào nhiều hơn, gấp mấy lần?
3. Có cần sửa nhiều bảng trong một giao dịch không?
4. Ai trong đội từng cứu được nó lúc hỏng?

Câu cuối thường quyết định. Postgres làm ổn phần lớn việc cho tới khá lớn. Thêm loại thứ hai khi đã đo và thấy thiếu, vì mỗi loại là thêm một thứ phải sao lưu, nâng cấp và trực.

## Được và mất

| Được | Mất |
| --- | --- |
| Đúng loại thì nhanh hơn hàng chục lần | Thêm loại là thêm việc vận hành |
| Hiểu vì sao nó chậm khi nó chậm | Dữ liệu phải chép giữa các nơi |

## Tự kiểm tra

Báo cáo tính tổng một cột trên 500 triệu dòng, chạy mỗi giờ. Loại nào hợp?
- [ ] B-tree, thêm index vào cột đó
- [ ] LSM
- [x] Lưu theo cột
> Cần đọc gần hết các dòng nhưng chỉ một cột. Lưu theo dòng thì phải kéo cả những cột không dùng.

## Đọc thêm

- [Designing Data-Intensive Applications](https://dataintensive.net/), Martin Kleppmann, chương về lưu trữ
- [ClickHouse: Why is it so fast?](https://clickhouse.com/docs/get-started/about/why-clickhouse-is-so-fast)
