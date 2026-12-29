---
title: Đơn đã lưu, email không bao giờ tới
track: data
order: 6
pattern: Transactional outbox
level: Nâng cao
scenario: Hệ thống lưu đơn hàng rồi gửi sự kiện sang broker, thỉnh thoảng một trong hai bị mất.
symptom: Lưu xong nhưng sự kiện bị mất
decision: Ghi đơn hàng và sự kiện trong cùng một transaction, việc gửi đi để tiến trình khác lo.
---

## Chuyện gì xảy ra

```
await db.commit()      // xong
await broker.publish() // máy chết đúng chỗ này
```

Đơn có trong database, sự kiện thì không. Kho không biết để đóng gói. Đổi thứ tự cũng không cứu được: gửi sự kiện trước, rồi database lỗi, kho đi đóng gói một đơn không tồn tại.

## Cách làm

Thêm bảng `outbox` trong chính database đó. Hai lệnh ghi nằm chung một transaction, nên cùng có hoặc cùng không.

```flow
API -> *Postgres: orders + outbox | Một transaction, hoặc có cả hai hoặc không có gì
Outbox ~> Tiến trình gửi ~> Broker ~> Kho, email | Gửi xong mới đánh dấu đã gửi
```

Tiến trình gửi lấy từng lô, nhiều bản chạy song song vẫn không giành nhau:

```
SELECT id, payload FROM outbox
WHERE sent_at IS NULL
ORDER BY id LIMIT 100
FOR UPDATE SKIP LOCKED;
```

Nó có thể gửi xong rồi chết trước khi đánh dấu, nên một sự kiện có lúc đi hai lần. Bên nhận lưu mã sự kiện đã xử lý và bỏ qua mã trùng.

Nhớ dọn các dòng đã gửi và đặt cảnh báo khi dòng cũ nhất chờ quá lâu.

## Được và mất

| Được | Mất |
| --- | --- |
| Không mất sự kiện | Sự kiện tới trễ một chút |
| Broker chết thì đơn vẫn lưu được | Thêm bảng và tiến trình phải trông |
| Không cần transaction xuyên hệ thống | Bên nhận phải tự lọc trùng |

## Tự kiểm tra

Dùng outbox rồi, bên nhận còn cần lọc trùng không?
- [ ] Không, outbox gửi đúng một lần
- [x] Có, vì một sự kiện vẫn có thể được gửi lại
> Outbox bảo đảm sự kiện được gửi ít nhất một lần. Phần "chỉ xử lý một lần" là việc của bên nhận.

## Đọc thêm

- [Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html), microservices.io
