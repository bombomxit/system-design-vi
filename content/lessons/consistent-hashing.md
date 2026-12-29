---
title: Thêm một máy cache, 80% dữ liệu phải nạp lại
track: scale
order: 7
pattern: Consistent hashing
level: Nâng cao
scenario: Có bốn máy cache, chia bằng `hash % 4`. Thêm máy thứ năm, gần hết cache trật chỗ và database lãnh đủ.
symptom: Thêm bớt máy làm dữ liệu phải chuyển gần hết
decision: Chia theo vòng băm hoặc theo số ô cố định, để thêm một máy chỉ chuyển một phần nhỏ.
---

## Chuyện gì xảy ra

`hash % 4` thành `hash % 5` thì một khóa chỉ ở yên chỗ cũ khi hai phép chia cho cùng kết quả. Điều đó xảy ra với một phần năm số khóa. 80% còn lại đổi máy cùng một lúc.

## Cách làm

**Vòng băm.** Đặt máy và khóa lên cùng một vòng tròn số. Khóa thuộc về máy đầu tiên gặp khi đi theo chiều kim đồng hồ.

```flow
Khóa "gio-hang:7" -> Băm ra vị trí trên vòng -> *Máy gần nhất phía trước
```

Thêm máy thứ năm thì nó chỉ nhận phần nằm ngay trước nó, trung bình một phần năm số khóa. Các khóa khác không nhúc nhích.

Đặt mỗi máy một điểm trên vòng thì chia rất lệch: có máy ôm 40%. Nên mỗi máy có 100 tới 200 điểm rải khắp vòng. Máy mạnh thì cho nhiều điểm hơn.

**Ô cố định.** Cách này dễ hiểu và dễ vận hành hơn. Chia sẵn thành nhiều ô, nhiều hơn hẳn số máy, rồi giao ô cho máy. Redis Cluster dùng 16.384 ô.

```flow
Khóa -> Băm ra số ô -> *Bảng: ô nào ở máy nào -> Máy
```

Khóa nằm ô nào thì không bao giờ đổi. Thêm máy chỉ là sửa bảng và chuyển vài ô qua.

Cả hai cách chỉ chia đều **số khóa**, không chia đều **số lượt đọc**. Một khóa quá nóng vẫn làm một máy cháy, xem [phân mảnh nóng](hot-partition.md).

## Được và mất

| Được | Mất |
| --- | --- |
| Thêm bớt máy ít xáo trộn | Phức tạp hơn phép chia lấy dư |
| Máy mạnh nhận nhiều hơn được | Vẫn phải chuyển dữ liệu, chỉ là ít hơn |

## Tự kiểm tra

Có chín máy cache chia theo vòng băm, thêm máy thứ mười. Khoảng bao nhiêu khóa đổi chỗ?
- [ ] Gần hết
- [ ] Một nửa
- [x] Một phần mười
> Máy mới nhận phần của nó, tức một phần mười. Nếu dùng phép chia lấy dư thì 90% khóa sẽ đổi chỗ.

## Đọc thêm

- [Redis Cluster specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/), Redis
- [Consistent hashing](https://en.wikipedia.org/wiki/Consistent_hashing), Wikipedia
