---
title: Nhét hết vào một cột JSON, giờ không lọc nổi
track: data
order: 1
pattern: Bảng hay tài liệu
level: Cơ bản
scenario: Mỗi loại sản phẩm có thuộc tính riêng nên đội lưu hết vào một cột JSON. Nửa năm sau, "lọc theo giá" mất 6 giây và có giá ghi bằng chữ.
symptom: Không biết nên lưu thành cột, thành JSON hay sang MongoDB
decision: Thứ gì cần lọc, cần nối hoặc cần đúng thì làm cột. Phần còn lại, mỗi nơi một khác, thì để JSON.
---

## Chuyện gì xảy ra

JSON cho phép ghi bất cứ thứ gì, nên ai cũng ghi theo ý mình: `price`, `gia`, `"150k"`. Database không cản. Lỗi chỉ hiện ra lúc đọc, sau nửa năm.

## Cách làm

Hỏi dữ liệu này được **đọc** thế nào.

```flow
Sản phẩm -> *Cột: tên, giá, danh mục, còn bán | Lọc, sắp xếp, ràng buộc
Sản phẩm -> JSON: số cổng USB, chất vải, độ phân giải | Chỉ hiện ra, mỗi loại một khác
```

Postgres làm được cả hai trong một bảng. `jsonb` có index GIN cho câu hỏi "sản phẩm nào có thuộc tính này". Còn lọc theo khoảng, như giá từ 100 tới 200, thì phải tách ra cột hoặc tạo index trên đúng biểu thức đó.

**Khi nào kiểu tài liệu hợp hơn?** Khi một lần mở luôn cần cả cụm, và cụm đó hiếm khi nối với thứ khác: một bài viết cùng các khối nội dung, một biểu mẫu cùng câu trả lời.

**Khi nào bảng hợp hơn?** Khi một thứ được nhiều nơi dùng chung. Chép tên khách vào từng đơn dạng tài liệu thì khách đổi tên là phải sửa nghìn chỗ. Riêng giá và địa chỉ lúc đặt hàng thì **nên** chép, vì đơn phải giữ đúng thời điểm đó.

**Khi nào cần đồ thị?** Khi câu hỏi là "bạn của bạn của bạn", đi nhiều bước không biết trước. Hai ba bước thì `WITH RECURSIVE` trong Postgres vẫn ổn.

"Không cần khuôn" chỉ là chuyển khuôn từ database sang code. Đã dùng JSON thì vẫn phải kiểm tra trước khi ghi, và ghi kèm số phiên bản của khuôn.

## Được và mất

| | Cột | JSON |
| --- | --- | --- |
| Thêm thuộc tính | Phải chạy migration | Ghi luôn |
| Dữ liệu sai kiểu | Bị chặn khi ghi | Lọt vào, lộ ra khi đọc |
| Nối với bảng khác | Dễ, có khóa ngoại | Khó và chậm |

## Tự kiểm tra

Đơn hàng có nên lưu lại giá sản phẩm lúc mua không?
- [x] Có, vì giá sau này sẽ đổi
- [ ] Không, nối sang bảng sản phẩm là đủ
- [ ] Chỉ lưu khi có giảm giá
> Nối sang bảng sản phẩm thì hóa đơn năm ngoái sẽ hiện giá của hôm nay.

## Đọc thêm

- [JSON Types](https://www.postgresql.org/docs/current/datatype-json.html), PostgreSQL
- [Designing Data-Intensive Applications](https://dataintensive.net/), Martin Kleppmann, chương về mô hình dữ liệu
