---
title: Rút gọn link: tính trước, vẽ sau
track: foundation
order: 1
pattern: Ước lượng tải
level: Cơ bản
scenario: Trường đại học cần rút gọn hàng triệu link tuyển sinh, in lên tờ rơi và gửi qua tin nhắn.
symptom: Chưa biết bắt đầu thiết kế từ đâu
decision: Viết ra con số và lời hứa với người dùng trước, rồi mới chọn database hay cache.
---

## Chuyện gì xảy ra

Đề bài nghe đơn giản, nên nhiều người vẽ luôn Kafka, Redis và sharding. Tính thử thì thấy khác. Một triệu link mới mỗi ngày chỉ là khoảng 12 lượt ghi mỗi giây. Nếu mỗi link được bấm 100 lần, lượt đọc trung bình khoảng 1.200 mỗi giây, giờ cao điểm gấp vài lần.

Mỗi link tốn chừng 500 byte, một năm khoảng 180 GB. Một máy PostgreSQL khỏe chứa được. Vậy bài này khó ở chỗ khác: link đã in lên giấy thì không được chết, và không được đổi nơi đến ngoài ý muốn.

## Cách làm

Tách hai đường. Đường tạo link hiếm và chậm một chút cũng được. Đường chuyển hướng phải nhanh và luôn sống.

```flow
Người bấm -> Chuyển hướng -> Cache -> *Postgres | Đường đọc: nhanh, chịu tải chính
Người tạo -> API tạo link -> *Postgres | Đường ghi: kiểm tra quyền, chống trùng mã
```

- **Sinh mã:** 7 ký tự trong bảng 62 chữ và số cho khoảng 3.500 tỷ mã. Tạo ngẫu nhiên, đặt ràng buộc `UNIQUE`, trùng thì thử lại.
- **301 hay 302:** trình duyệt nhớ 301 rất lâu, nên bạn mất số đếm lượt bấm và khó đổi đích. Cần thống kê thì dùng 302.
- **Đếm lượt bấm:** đẩy ra chạy nền, đừng bắt người bấm chờ.

## Được và mất

| Chọn | Được | Mất |
| --- | --- | --- |
| Mã ngẫu nhiên | Khó đoán link của người khác | Phải xử lý khi trùng |
| Mã tăng dần | Không bao giờ trùng | Lộ số lượng, dễ bị dò |
| 302 thay vì 301 | Đếm được, đổi đích được | Mọi lượt bấm đều về máy chủ |

## Tự kiểm tra

Một triệu link mới mỗi ngày tương đương bao nhiêu lượt ghi mỗi giây?
- [x] Khoảng 12
- [ ] Khoảng 1.200
- [ ] Khoảng 12.000
> Một ngày có 86.400 giây. Tính nhẩm được con số này giúp bạn khỏi dựng sharding quá sớm.

## Đọc thêm

- [System Design Primer](https://github.com/donnemartin/system-design-primer): có phần ước lượng nhanh rất hay dùng.
