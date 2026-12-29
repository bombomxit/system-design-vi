---
title: Ai cũng thấy chỗ sẽ sập, không ai nói ra
track: architecture
order: 11
pattern: Risk storming
level: Trung cấp
scenario: Sau sự cố, ba người cùng nói "tôi biết trước chỗ đó sẽ chết". Trước sự cố thì không ai nhắc.
symptom: Rủi ro ai cũng biết mà không ai ghi lại
decision: Mỗi quý ngồi một giờ, từng người tự chấm rủi ro trên sơ đồ, rồi so với nhau.
---

## Chuyện gì xảy ra

Rủi ro nằm trong đầu từng người. Người làm database biết ổ đĩa còn hai tháng là đầy. Người làm API biết đối tác hay lỗi lúc nửa đêm. Họp chung thì người nói to thắng, người biết thật lại im.

## Cách làm

```flow
In sơ đồ hệ thống -> *Mỗi người tự chấm, không bàn -> So kết quả -> Chọn việc làm trước
```

Mỗi rủi ro chấm hai số từ 1 tới 3: khả năng xảy ra, và thiệt hại nếu xảy ra. Nhân lại.

| Điểm | Nghĩa là |
| --- | --- |
| 1 tới 2 | Biết vậy, chưa cần làm |
| 3 tới 4 | Ghi vào kế hoạch |
| 6 tới 9 | Có người nhận và có ngày xong |

Chấm riêng trước là điều quan trọng nhất. Chỗ đáng nói là chỗ lệch điểm: năm người chấm 1 mà một người chấm 9 thì hãy nghe người đó. Họ có thể biết chuyện người khác chưa biết.

Công nghệ cả đội chưa ai từng chạy thật thì mặc định 9 điểm, cho tới khi có người thử xong.

## Được và mất

| Được | Mất |
| --- | --- |
| Lộ ra chuyện chỉ một người biết | Một giờ của cả đội |
| Có lý do để xin thời gian sửa | Không làm tiếp thì lần sau không ai tham gia |
| Người mới hiểu hệ thống rất nhanh | Điểm số chỉ để so, không phải xác suất thật |

## Tự kiểm tra

Năm người chấm 1, một người chấm 9 cho cùng một chỗ. Làm gì?
- [ ] Lấy trung bình
- [x] Mời người chấm 9 giải thích trước
- [ ] Theo số đông
> Điểm lệch nghĩa là có thông tin chưa được chia sẻ. Lấy trung bình là vứt đi đúng thứ mình đang tìm.

## Đọc thêm

- [Risk-storming](https://riskstorming.com/), hướng dẫn từng bước
