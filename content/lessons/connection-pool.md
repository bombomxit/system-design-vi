---
title: Database báo "too many clients"
track: data
order: 3
pattern: Connection pool
level: Trung cấp
scenario: CPU database mới 20% mà ứng dụng báo lỗi không kết nối được. Khởi động lại thì chạy, một giờ sau lại lỗi.
symptom: Hết kết nối trong khi database vẫn rảnh
decision: Giới hạn tổng số kết nối từ mọi bản cộng lại, và đặt một bộ gom ở giữa khi có nhiều bản.
---

## Chuyện gì xảy ra

Mỗi kết nối Postgres là một tiến trình riêng, tốn bộ nhớ dù đang ngồi không. Mặc định chỉ cho 100. Mười bản, mỗi bản giữ 20 kết nối là 200, và phần lớn trong số đó không làm gì.

## Cách làm

```flow
10 bản ứng dụng -> *PgBouncer: 200 vào, 30 ra -> Postgres
```

Tăng `max_connections` lên 1.000 không chữa được bệnh. Database có 8 nhân thì chỉ làm được từng ấy việc cùng lúc, thêm người chen vào chỉ làm mọi người chậm hơn. Bắt đầu với số kết nối làm việc khoảng gấp đôi số nhân rồi đo.

**Tính tổng, đừng tính một bản.** Số bản tối đa nhân số kết nối mỗi bản, cộng worker, cộng migration, cộng người đang mở công cụ xem dữ liệu. Tất cả phải dưới giới hạn.

**Tìm chỗ giữ kết nối quá lâu.** Đây thường mới là nguyên nhân thật:

- Mở giao dịch rồi gọi API đối tác ở giữa. Đối tác chậm 5 giây thì kết nối bị giữ 5 giây.
- Lỗi giữa chừng mà không trả kết nối lại.
- Phiên `idle in transaction`. Đặt `idle_in_transaction_session_timeout` để Postgres tự cắt.

```
SELECT state, count(*), max(now() - state_change) AS lau_nhat
FROM pg_stat_activity GROUP BY state;
```

PgBouncer ở chế độ transaction trả kết nối ngay sau mỗi giao dịch, nên tiết kiệm nhất. Đổi lại, những thứ sống theo phiên như `LISTEN` hay khóa advisory theo phiên không dùng được qua nó.

## Được và mất

| Được | Mất |
| --- | --- |
| Thêm bản không làm sập database | Thêm một chặng phải trông |
| Lúc đông thì chờ một chút thay vì lỗi | Vài tính năng theo phiên không dùng được |

## Tự kiểm tra

Trong giao dịch có một lời gọi sang cổng thanh toán. Nên sửa thế nào?
- [ ] Tăng số kết nối tối đa
- [x] Đưa lời gọi ra ngoài giao dịch
- [ ] Tăng hạn chờ của lời gọi
> Giao dịch chỉ nên bọc các câu lệnh database. Chờ mạng bên trong là giữ kết nối và giữ cả khóa.

## Đọc thêm

- [PgBouncer: Features](https://www.pgbouncer.org/features.html)
- [Number of database connections](https://wiki.postgresql.org/wiki/Number_Of_Database_Connections), PostgreSQL Wiki
