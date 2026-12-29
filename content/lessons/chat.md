---
title: Tin nhắn tới lộn xộn, có tin mất hẳn
track: design
order: 6
pattern: Chat thời gian thực
level: Nâng cao
scenario: Khách nhắn "Hủy đơn nhé" rồi "À thôi giữ lại". Bên kia nhận ngược thứ tự và hủy đơn.
symptom: Tin nhắn mất hoặc sai thứ tự khi mạng yếu
decision: Lưu trước, đánh số theo từng cuộc trò chuyện, rồi mới đẩy. Mất mạng thì hỏi lại từ số cuối cùng.
---

## Chuyện gì xảy ra

WebSocket cho cảm giác tin nào gửi cũng tới. Thực tế điện thoại vào thang máy, kết nối đứt, và những tin gửi trong lúc đó biến mất nếu máy chủ chỉ đẩy một lần.

## Cách làm

```flow
Người gửi -> Máy chủ chat -> *Lưu, cấp số thứ tự -> Báo đã gửi
Máy chủ chat ~> Người nhận đang mở app
Máy chủ chat ~> Thông báo đẩy | Khi người nhận không mở app
```

- **Lưu rồi mới đẩy.** Đẩy chỉ là cách báo cho nhanh. Sự thật nằm trong database.
- **Số thứ tự theo từng cuộc trò chuyện.** Đừng xếp theo giờ trên điện thoại, đồng hồ mỗi máy một khác.
- **Kết nối lại thì hỏi từ số cuối.** "Tôi có tới 41, cho tôi phần sau." Cách này lo luôn tin bị mất và tin bị thiếu ở giữa.
- **Người gửi tự tạo mã tin.** Bấm gửi hai lần vì mạng chậm thì máy chủ thấy trùng mã và bỏ qua.

**Nhiều máy chủ chat:** An nối máy 1, Bình nối máy 3. Máy 1 lưu xong thì phát lên một kênh chung như Redis Pub/Sub, máy 3 nghe và đẩy cho Bình. Kênh này rớt tin cũng không sao, vì Bình sẽ hỏi lại từ số cuối.

**Đang trực tuyến:** app báo mỗi 30 giây, quá 60 giây không thấy thì coi như đã rời. Đừng báo từng lần chớp mạng cho cả nhóm 500 người.

**Đã đọc:** mỗi người trong cuộc trò chuyện chỉ cần một số "đã đọc tới 41", không cần đánh dấu từng tin.

## Được và mất

| Được | Mất |
| --- | --- |
| Mất mạng không mất tin | Mỗi tin phải ghi xong mới báo đã gửi |
| Thứ tự giống nhau trên mọi máy | Kết nối dài, deploy phải cho ngắt từ từ |

## Tự kiểm tra

Điện thoại mất mạng 10 phút rồi có lại. Làm sao lấy đủ tin?
- [ ] Máy chủ giữ kết nối cũ và gửi lại
- [ ] Tải lại toàn bộ cuộc trò chuyện
- [x] Gửi số thứ tự cuối cùng đã có, máy chủ trả phần sau đó
> Máy khách biết rõ nhất mình đang có tới đâu. Máy chủ không phải nhớ trạng thái của từng điện thoại.

## Đọc thêm

- [RFC 6455: WebSocket](https://datatracker.ietf.org/doc/html/rfc6455)
- [How Discord Stores Trillions of Messages](https://discord.com/blog/how-discord-stores-trillions-of-messages), Discord
