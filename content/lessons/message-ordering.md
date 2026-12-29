---
title: Tin "đã hủy" tới trước tin "đã tạo"
track: data
order: 8
pattern: Thứ tự tin nhắn
level: Nâng cao
scenario: Kho nhận tin hủy một đơn chưa từng thấy nên bỏ qua. Hai giây sau tin tạo đơn tới, và kho đóng gói.
symptom: Tin xử lý sai thứ tự khi chạy nhiều worker
decision: Cùng một đơn thì vào cùng một phân vùng. Bên nhận vẫn kiểm tra số phiên bản.
---

## Chuyện gì xảy ra

Một hàng đợi, bốn worker. Tin "tạo" vào worker A đang bận, tin "hủy" vào worker B đang rảnh. B xong trước. Hàng đợi giao đúng thứ tự, còn việc xử lý thì không.

## Cách làm

Không cần giữ thứ tự cho tất cả, chỉ cần cho từng đơn.

```flow
Tin của đơn 7 -> *Phân vùng 3 -> Worker 3 | Cùng mã đơn thì luôn vào cùng chỗ
Tin của đơn 8 -> *Phân vùng 1 -> Worker 1 | Đơn khác chạy song song thoải mái
```

Kafka làm việc này bằng khóa của tin. Lấy mã đơn làm khóa là đủ. Số phân vùng là số worker tối đa chạy song song, nên hãy đặt dư. Tăng phân vùng về sau thì cùng một khóa có thể đổi chỗ, và thứ tự bị đứt ở đúng thời điểm đó.

Vẫn chưa đủ. Thử lại, phát lại hay chuyển từ hàng đợi khác tới đều có thể làm xáo thứ tự. Nên bên nhận tự kiểm tra:

```
UPDATE don_hang
SET trang_thai = $2, phien_ban = $3
WHERE id = $1 AND phien_ban < $3
```

Mỗi thay đổi của đơn tăng phiên bản lên một. Tin phiên bản 4 tới sau tin phiên bản 5 thì câu lệnh không sửa dòng nào, và bạn bỏ qua nó.

Gặp tin hủy của đơn chưa có thì đừng lờ đi. Ghi một dòng "đã hủy" với phiên bản đó, để khi tin tạo tới thì biết là đã muộn.

## Được và mất

| Được | Mất |
| --- | --- |
| Đúng thứ tự mà vẫn chạy song song | Đơn quá nhiều tin làm nóng một phân vùng |
| Tin trùng cũng tự bị bỏ qua | Bên gửi phải đánh số phiên bản |

## Tự kiểm tra

Chọn gì làm khóa cho tin về đơn hàng?
- [ ] Mã ngẫu nhiên, để chia đều
- [x] Mã đơn hàng
- [ ] Loại tin: tạo, sửa, hủy
> Lấy loại tin làm khóa thì tin tạo và tin hủy của cùng một đơn nằm ở hai phân vùng, đúng lỗi ban đầu.

## Đọc thêm

- [Kafka: Introduction](https://kafka.apache.org/intro), phần Topics và partitions
