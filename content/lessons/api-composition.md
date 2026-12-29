---
title: Một trang sản phẩm gọi bảy service
track: microservices
order: 9
pattern: API composition
level: Trung cấp
scenario: Trang chi tiết cần tên, giá, tồn kho, đánh giá, gợi ý, vận chuyển và khuyến mãi. Đánh giá chậm thì cả trang chậm.
symptom: Một trang cần dữ liệu từ nhiều service
decision: Gọi song song, đặt hạn chờ chung, và cho phép thiếu phần phụ.
---

## Chuyện gì xảy ra

Bảy lời gọi song song thì thời gian bằng lời gọi chậm nhất. Nếu mỗi service có 1% lượt chậm thì gần 7% lượt mở trang sẽ dính ít nhất một lượt chậm. Càng gộp nhiều, càng dễ gặp.

## Cách làm

Chia dữ liệu thành phần bắt buộc và phần có thì tốt.

```flow
Trang chi tiết -> *Nơi gộp -> Tên và giá | Bắt buộc: thiếu thì báo lỗi
Nơi gộp -> Tồn kho | Chờ tối đa 200 ms, quá thì ghi "đang cập nhật"
Nơi gộp -> Đánh giá, gợi ý | Chờ tối đa 200 ms, quá thì ẩn đi
```

```
const [product, stock, reviews] = await Promise.allSettled([
  getProduct(id, { timeout: 500 }),
  getStock(id, { timeout: 200 }),
  getReviews(id, { timeout: 200 }),
])
if (product.status === 'rejected') throw product.reason
```

Dùng `allSettled` chứ không dùng `all`. Với `all`, một phần phụ hỏng là mất cả trang.

Danh sách 20 sản phẩm thì đừng gọi giá 20 lần. Mở một API nhận nhiều mã: `GET /prices?ids=1,2,3`.

Gộp ở đâu? Gộp ở [gateway hoặc BFF](api-gateway-bff.md) khi các service ở cùng trung tâm dữ liệu. Để trình duyệt tự gọi khi từng phần hiện độc lập và khách có thể thấy phần trên trước.

Trang được xem rất nhiều mà vẫn chậm thì đổi cách: dựng sẵn dữ liệu trang bằng [CQRS](cqrs.md).

## Được và mất

| Được | Mất |
| --- | --- |
| Khách chờ một lượt | Phải định nghĩa rõ phần nào được thiếu |
| Phần phụ hỏng, trang vẫn chạy | Số cũ hoặc trống ở vài chỗ |

## Tự kiểm tra

Service đánh giá trả lời mất 3 giây. Trang nên làm gì?
- [ ] Chờ đủ 3 giây
- [ ] Báo lỗi cả trang
- [x] Hiện trang ngay, ẩn phần đánh giá
> Khách vào để xem hàng và giá. Thiếu đánh giá thì vẫn mua được.

## Đọc thêm

- [API Composition](https://microservices.io/patterns/data/api-composition.html), microservices.io
- [The Tail at Scale](https://research.google/pubs/the-tail-at-scale/), Google
