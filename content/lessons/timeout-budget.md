---
title: Một cú bấm thành 27 lời gọi
track: reliability
order: 2
pattern: Hạn chờ và thử lại
level: Trung cấp
scenario: Database chậm. Ba tầng, tầng nào cũng thử ba lần. Mỗi cú bấm của khách dội xuống database 27 lần.
symptom: Hệ thống đang yếu thì bị chính mình đánh sập
decision: Chỉ một tầng được thử lại, và cả chuỗi dùng chung một hạn chờ.
---

## Chuyện gì xảy ra

Thử lại cứu được lỗi thoáng qua. Khi bên dưới quá tải thì mỗi lần thử lại là thêm tải. Giao diện thử ba lần, API thử ba lần, service thử ba lần: 3 × 3 × 3 = 27.

Tệ hơn, khách đã bỏ đi từ giây thứ năm, còn máy chủ vẫn miệt mài làm việc cho họ tới giây thứ 60.

## Cách làm

```flow
Khách: 3 giây -> API: còn 2,8 giây -> *Service: còn 2,5 giây -> Database
```

**Một ngân sách cho cả chuỗi.** Đầu vào đặt hạn 3 giây. Mỗi tầng truyền xuống phần còn lại. Hết giờ thì mọi tầng cùng dừng. gRPC có sẵn chuyện này, với HTTP thì tự truyền qua một header.

**Hạn chờ lấy từ số đo, không lấy từ cảm giác.** 99% lượt gọi xong trong 300 ms thì đặt khoảng 500 ms. Thư viện HTTP thường không có hạn chờ, hoặc đặt rất dài. Luôn khai báo rõ.

**Thử lại có luật:**

- Chỉ thử ở tầng gần chỗ lỗi nhất, tối đa hai lần.
- Chỉ thử lỗi có thể tự hết: mất kết nối, 503, 429. Lỗi 400 thử một trăm lần vẫn là 400.
- Chờ lâu dần và cộng thêm khoảng ngẫu nhiên. Không có phần ngẫu nhiên thì một nghìn máy cùng thử lại ở đúng giây thứ hai.
- Giới hạn tỉ lệ. Khi số lần thử lại vượt 10% số lời gọi thì ngừng thử, vì đó không còn là lỗi thoáng qua.
- Chỉ thử lại thao tác [gọi hai lần không sao](payments-retry.md).

## Được và mất

| Được | Mất |
| --- | --- |
| Lỗi nhỏ tự hết, khách không biết | Có lượt bị cắt dù chờ thêm chút là xong |
| Lúc quá tải thì nhẹ đi, không nặng thêm | Phải truyền hạn chờ qua mọi tầng |

## Tự kiểm tra

Đối tác trả lỗi 400. Có nên thử lại không?
- [ ] Có, ba lần
- [ ] Có, nhưng chờ lâu hơn
- [x] Không
> Mã 400 nghĩa là nội dung gửi đi sai. Gửi lại y như cũ thì kết quả vẫn vậy.

## Đọc thêm

- [Timeouts, retries and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/), AWS
- [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/), Google SRE
