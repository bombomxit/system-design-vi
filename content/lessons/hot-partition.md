---
title: Chia mười máy mà một máy vẫn cháy
track: scale
order: 6
pattern: Sharding và hot partition
level: Nâng cao
scenario: Dữ liệu chia đều cho mười máy, nhưng một shop bán chạy làm riêng một máy chạm 100% CPU.
symptom: Một máy quá tải, các máy khác rảnh
decision: Chọn khóa chia theo cách dữ liệu được đọc, và xử lý riêng vài khách quá lớn.
---

## Chuyện gì xảy ra

Chia theo mã shop giúp mọi đơn của một shop nằm cùng máy, truy vấn rất gọn. Nhưng các shop không bằng nhau. Shop lớn nhất có thể chiếm 30% lượng đơn, và nó nằm trọn trên một máy.

Chia theo ngày còn dễ hỏng hơn: mọi lượt ghi hôm nay dồn vào máy giữ ngày hôm nay.

## Cách làm

```flow
Đơn hàng -> *Băm mã shop -> Máy 1 đến 10 | Shop thường: một shop nằm trên một máy
Đơn của shop lớn -> *Mã shop + số 0 đến 7 -> Tám phần | Shop lớn: rải ra, lúc đọc phải gộp lại
```

Trước khi chia, thử những thứ rẻ hơn: thêm index, đưa báo cáo sang bản sao đọc, dọn dữ liệu cũ, mua máy lớn hơn. Chia rồi thì rất khó quay lại.

Khi phải chia:

- Khóa chia nên có mặt trong hầu hết truy vấn. Thiếu nó, bạn phải hỏi cả mười máy.
- Chia thành nhiều phần nhỏ hơn số máy, ví dụ 256 phần trên 10 máy. Thêm máy chỉ là chuyển vài phần sang.
- Theo dõi phần nóng nhất, đừng nhìn trung bình.

## Được và mất

| Được | Mất |
| --- | --- |
| Ghi được nhiều hơn một máy chịu nổi | Truy vấn ngang nhiều máy chậm và rắc rối |
| Một máy chết chỉ mất một phần | Không còn transaction chung dễ dàng |
| Thêm máy khi cần | Vận hành và backup khó hơn hẳn |

## Tự kiểm tra

Vì sao chia theo ngày tạo thường không tốt cho bảng đơn hàng?
- [ ] Ngày tháng tốn chỗ lưu
- [x] Mọi lượt ghi mới dồn vào cùng một máy
- [ ] Không băm được ngày tháng
> Dữ liệu mới luôn là dữ liệu nóng. Khóa chia tốt phải rải được lượt ghi của hôm nay.

## Đọc thêm

- [Sharding](https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding), Microsoft
- [Designing Data-Intensive Applications](https://dataintensive.net/), Martin Kleppmann
