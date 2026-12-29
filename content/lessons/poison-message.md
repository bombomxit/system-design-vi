---
title: Một tin hỏng chặn cả hàng đợi
track: reliability
order: 5
pattern: Dead letter queue
level: Trung cấp
scenario: Một đơn có tên khách chứa ký tự lạ. Worker đọc, lỗi, trả lại, đọc lại. Sau nó là 8.000 đơn đang chờ.
symptom: Hàng đợi đứng yên, log lặp mãi một lỗi
decision: Thử vài lần không được thì chuyển sang hàng riêng, có người nhận báo động và có cách chạy lại.
---

## Chuyện gì xảy ra

Hàng đợi giữ tin cho tới khi có người báo đã xử lý xong. Tin này sẽ không bao giờ xong. Với Kafka thì cả phân vùng đứng sau nó. Với hàng đợi thường thì nó quay vòng mãi và ăn hết công của worker.

## Cách làm

Trước hết phân biệt hai loại lỗi:

```flow
Lỗi thoáng qua: mất mạng, 503 -> Chờ rồi thử lại
Lỗi vĩnh viễn: sai khuôn, thiếu dữ liệu -> *Hàng đợi tin hỏng | Thử lại cũng vô ích
```

Lỗi thoáng qua mà quá năm lần thì cũng chuyển sang hàng tin hỏng.

Chuyển đi mới là một nửa. Nửa còn lại hay bị quên:

1. **Báo động khi có tin đầu tiên.** Không ai tự mở hàng tin hỏng ra xem. Đơn của khách nằm đó mấy tháng cũng không ai hay.
2. **Ghi kèm lý do:** lỗi gì, lần thử thứ mấy, phiên bản code nào.
3. **Có nút chạy lại.** Sửa code xong thì đẩy tin về hàng chính. Chạy thử một tin trước, rồi mới đẩy hết.
4. **Có người chịu trách nhiệm** và một hạn xử lý.

**Coi chừng thứ tự.** Đơn 7 có ba tin: tạo, sửa, hủy. Tin "tạo" vào hàng tin hỏng thì hai tin sau làm gì? Nếu thứ tự quan trọng, giữ luôn các tin sau của đơn 7, còn đơn khác vẫn chạy. Xem [thứ tự tin nhắn](message-ordering.md).

**Tin hỏng hàng loạt** thường không phải tại tin. Đó là database chết hoặc bản deploy vừa rồi. Khi tỉ lệ lỗi tăng vọt thì dừng worker, đừng đẩy cả nghìn tin tốt sang hàng tin hỏng.

## Được và mất

| Được | Mất |
| --- | --- |
| Một tin hỏng không cản ai | Thêm một nơi phải trông |
| Có đủ dữ liệu để sửa | Tin chạy lại có thể tới muộn hàng giờ |

## Tự kiểm tra

Trong hai phút có 3.000 tin lỗi, tất cả đều "không nối được database". Làm gì?
- [x] Dừng worker, chờ database sống lại
- [ ] Chuyển hết sang hàng tin hỏng
- [ ] Tăng số lần thử lên 50
> Tin không hỏng, chỗ xử lý mới hỏng. Để chúng nằm yên trong hàng thì không phải chạy lại gì cả.

## Đọc thêm

- [Dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html), Amazon SQS
