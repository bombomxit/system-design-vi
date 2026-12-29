---
title: Con bot lấy tin làm sập trang người ta
track: design
order: 9
pattern: Web crawler
level: Nâng cao
scenario: 50 worker cùng tải một trang báo nhỏ. Trang đó sập, chủ trang chặn IP của bạn.
symptom: Thu thập dữ liệu bị chặn, bị lặp hoặc chạy mãi không xong
decision: Xếp hàng theo từng trang web, mỗi trang một lượt một lúc, và nhớ mình đã đi đâu.
---

## Chuyện gì xảy ra

Tải một trang thì dễ. Tải một triệu trang thì gặp ba chuyện: làm phiền người ta, đi vòng tròn, và lưu mười bản của cùng một bài.

## Cách làm

```flow
Link chờ -> *Hàng đợi theo từng tên miền -> Tải trang -> Tách nội dung
Tách nội dung -> *Link mới, đã thấy chưa? -> Link chờ | Quay lại vòng sau
```

**Lịch sự trước.** Đọc `robots.txt` và làm theo. Mỗi tên miền chỉ một kết nối một lúc, cách nhau vài giây. Trang trả lời chậm đi thì mình cũng chậm lại. Ghi tên bot và một địa chỉ liên hệ trong `User-Agent`.

**Không đi vòng tròn:**

- Chuẩn hóa link trước khi so: bỏ phần sau `#`, bỏ `utm_source`, xếp lại tham số.
- Nhớ link đã đi. Với một tỉ link, một Bloom filter chấp nhận nhầm 1% cần khoảng 1,2 GB, vừa trong RAM. Nó có thể bảo "đã thấy" trong khi chưa, và bạn sót một ít trang. Nó không bao giờ bảo "chưa thấy" khi đã thấy.
- Giới hạn độ sâu và số trang mỗi tên miền. Trang lịch có nút "tháng sau" là đi được tới năm 9999.

**Không lưu trùng.** Hai link khác nhau có thể ra cùng một bài. Băm phần nội dung chính rồi so.

**Quay lại đúng nhịp.** Trang chủ báo thì mỗi giờ, bài từ năm ngoái thì mỗi tháng. Gửi `If-None-Match` để trang chưa đổi chỉ trả về 304, đỡ tốn cho cả hai.

Lấy được không có nghĩa là được dùng. Đọc điều khoản của trang, và cẩn thận với dữ liệu cá nhân.

## Được và mất

| Được | Mất |
| --- | --- |
| Không bị chặn, không làm phiền | Chậm hơn nhiều so với tải hết sức |
| Dừng rồi chạy tiếp được | Phải lưu trạng thái của mọi link |

## Tự kiểm tra

Có 50 worker và 200 trang web. Chia việc thế nào?
- [x] Mỗi tên miền một hàng đợi, một lúc chỉ một worker cầm
- [ ] Worker nào rảnh thì lấy link bất kỳ
- [ ] Chia đều link cho 50 worker
> Lấy bất kỳ thì có lúc cả 50 worker cùng đổ vào một trang nhỏ.

## Đọc thêm

- [RFC 9309: robots.txt](https://datatracker.ietf.org/doc/html/rfc9309)
