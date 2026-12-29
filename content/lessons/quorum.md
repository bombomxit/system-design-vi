---
title: Ghi thành công rồi, đọc lại ra giá trị cũ
track: data
order: 12
pattern: Quorum và CAP
level: Nâng cao
scenario: Dữ liệu có ba bản sao. Ghi vào một bản rồi báo xong. Lần đọc sau rơi vào bản chưa kịp cập nhật.
symptom: Database nhiều bản sao trả về dữ liệu cũ
decision: Chọn số bản phải ghi và số bản phải đọc sao cho hai nhóm luôn có ít nhất một bản chung.
---

## Chuyện gì xảy ra

Ba bản sao để máy chết không mất dữ liệu. Nhưng chờ cả ba ghi xong thì một máy chậm làm mọi người chậm. Chỉ chờ một thì đọc có thể gặp bản cũ.

## Cách làm

Gọi N là số bản sao, W là số bản phải ghi xong, R là số bản phải hỏi khi đọc. Nếu **W + R lớn hơn N** thì nhóm đọc và nhóm ghi chắc chắn chung nhau ít nhất một bản.

```flow
Ghi phiên bản 8 -> *Máy A, máy B đã ghi -> Báo xong | W = 2, máy C chưa kịp
Đọc -> Hỏi máy B, máy C -> *B có 8, C có 7 -> Trả về 8 | R = 2
```

| N = 3 | Hợp với | Đổi lại |
| --- | --- | --- |
| W=2, R=2 | Đa số trường hợp | Một máy chết vẫn đọc và ghi được |
| W=3, R=1 | Đọc rất nhiều | Một máy chết là không ghi được |
| W=1, R=1 | Lượt xem, nhật ký | Có thể đọc số cũ |

Đặt theo từng loại dữ liệu, không cần chung cho cả hệ thống. Cassandra cho chọn ở từng câu lệnh.

**Vẫn còn kẽ hở.** Hai người ghi cùng lúc thì ai thắng? Ghi được một máy rồi lỗi thì giá trị đó có lúc hiện, có lúc không. Cần đúng tuyệt đối, như số ghế còn lại, thì dùng database có giao dịch.

**Chuyện CAP** thật ra gọn thế này: khi mạng đứt giữa các bản sao, bạn chọn từ chối phục vụ hoặc chấp nhận trả số cũ. Lúc mạng bình thường thì vẫn phải chọn giữa nhanh và mới.

## Được và mất

| Được | Mất |
| --- | --- |
| Một máy chết không ai hay | Mỗi thao tác chờ nhiều máy |
| Chọn được mức đúng cho từng loại | Người viết code phải hiểu mình đang chọn gì |

## Tự kiểm tra

Có năm bản sao, ghi chờ ba bản. Đọc phải hỏi ít nhất mấy bản để thấy dữ liệu mới?
- [ ] Hai
- [x] Ba
- [ ] Năm
> 3 + 3 = 6, lớn hơn 5. Hỏi hai thì 3 + 2 = 5, có thể trúng đúng hai bản chưa cập nhật.

## Đọc thêm

- [Dynamo: Amazon's Highly Available Key-value Store](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf), Amazon
- [Please stop calling databases CP or AP](https://martin.kleppmann.com/2015/05/11/please-stop-calling-databases-cp-or-ap.html), Martin Kleppmann
