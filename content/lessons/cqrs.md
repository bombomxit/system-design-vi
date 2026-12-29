---
title: Mở báo cáo là trang bán hàng đứng
track: data
order: 9
pattern: CQRS
level: Nâng cao
scenario: Báo cáo doanh thu nối chín bảng, chạy 40 giây. Đúng lúc đó khách không đặt được hàng.
symptom: Đọc nặng làm chậm việc ghi
decision: Tách mô hình ghi và mô hình đọc. Bên đọc là bảng dựng sẵn đúng như màn hình cần.
---

## Chuyện gì xảy ra

Bảng thiết kế để ghi đúng thì chia nhỏ, không lặp. Màn hình thì muốn mọi thứ nằm sẵn trong một dòng. Một bộ bảng phục vụ cả hai thì bên nào cũng chịu thiệt.

## Cách làm

```flow
Đặt hàng -> *Bảng ghi: chuẩn, có ràng buộc
Bảng ghi ~> Sự kiện ~> *Bảng đọc: một dòng cho một đơn
Màn hình danh sách -> *Bảng đọc
```

Không cần làm hết một lần. Đi từng nấc và dừng khi đủ:

1. **Thêm index** và sửa truy vấn. Thường là hết chuyện.
2. **Đọc từ bản sao** của database. Báo cáo nặng không đụng tới máy chính nữa.
3. **Materialized view**, làm mới mỗi vài phút.
4. **Bảng đọc riêng**, cập nhật theo sự kiện. Có thể nằm ở nơi khác, như công cụ tìm kiếm.

Nấc 4 mới thường được gọi là CQRS đầy đủ. Nó đáng khi lượng đọc gấp ghi hàng trăm lần, hoặc khi cùng một dữ liệu cần nhiều hình dạng.

**Bảng đọc luôn tới sau.** Khách vừa đặt đơn mà danh sách chưa có thì họ sẽ đặt lần nữa. Sau khi ghi, lấy luôn kết quả trả về để hiện, đừng đọc lại từ bảng đọc.

**Phải dựng lại được từ đầu.** Sẽ có ngày bạn sửa lỗi trong bộ cập nhật và cần tính lại toàn bộ. Viết lệnh dựng lại ngay từ ngày đầu.

CQRS không bắt buộc đi cùng [event sourcing](event-sourcing.md). Hai quyết định riêng, đừng mua cả cặp.

## Được và mất

| Được | Mất |
| --- | --- |
| Đọc nhanh, không đụng việc ghi | Hai mô hình phải giữ khớp |
| Mỗi màn hình có bảng vừa ý | Số trên màn hình có thể trễ |

## Tự kiểm tra

Báo cáo nặng chạy hai lần mỗi ngày làm chậm trang bán hàng. Làm gì trước?
- [x] Cho báo cáo chạy trên bản sao của database
- [ ] Dựng CQRS đầy đủ với hàng đợi
- [ ] Tăng RAM cho máy chính
> Hai lần mỗi ngày thì chưa đáng nuôi thêm một mô hình. Bản sao tách được tải trong một buổi.

## Đọc thêm

- [CQRS](https://martinfowler.com/bliki/CQRS.html), Martin Fowler
