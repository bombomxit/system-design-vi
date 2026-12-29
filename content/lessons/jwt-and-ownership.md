---
title: Đổi số trên URL là xem được đơn của người khác
track: security
order: 1
pattern: Kiểm tra quyền trên dữ liệu
level: Trung cấp
scenario: API kiểm tra token rất kỹ, nhưng đổi /don-hang/1001 thành /don-hang/1002 thì thấy đơn của khách khác.
symptom: Đăng nhập đúng nhưng xem được dữ liệu người khác
decision: Token cho biết bạn là ai, còn mỗi lần đọc dữ liệu phải hỏi lại bạn có quyền với nó không.
---

## Chuyện gì xảy ra

Hai câu hỏi khác nhau bị gộp làm một. "Bạn là ai?" đã trả lời bằng token. "Đơn 1002 có phải của bạn không?" thì chưa ai hỏi. OWASP xếp lỗi này đứng đầu danh sách rủi ro cho API.

## Cách làm

Đưa chủ sở hữu vào ngay câu truy vấn, đừng lấy ra rồi mới kiểm tra:

```
SELECT * FROM orders
WHERE id = $1 AND customer_id = $2;
```

```flow
Request -> Gateway: token đúng không? -> *Service: đơn này của ai? -> Postgres | Hai câu hỏi, hai nơi trả lời
```

Không thấy thì trả 404, để người ngoài không dò được đơn nào có thật.

Với token JWT:

- Cố định thuật toán chấp nhận. Đừng tin trường `alg` trong token.
- Kiểm tra hạn dùng, nơi phát hành và nơi nhận (`exp`, `iss`, `aud`).
- Cho sống ngắn, khoảng 5 đến 15 phút, kèm refresh token thu hồi được. JWT đã phát ra thì khó thu hồi.
- Ai cũng đọc được nội dung JWT. Đừng để thông tin nhạy cảm trong đó.

Đổi mã số sang UUID chỉ làm khó đoán hơn. Link vẫn lộ qua log, email và ảnh chụp màn hình.

## Được và mất

| Được | Mất |
| --- | --- |
| Lỗi giao diện không thành lộ dữ liệu | Mọi truy vấn phải mang mã người dùng |
| Gateway hỏng cấu hình vẫn còn lớp sau | Phải viết test cho từng loại quyền |

Test đáng viết nhất: đăng nhập bằng khách A, gọi dữ liệu của khách B, phải nhận 404.

## Tự kiểm tra

Đã đổi mã đơn sang UUID, còn cần kiểm tra chủ đơn không?
- [ ] Không, UUID không đoán được
- [x] Có, vì link có thể bị lộ hoặc chia sẻ
> Khó đoán không phải là quyền truy cập. Ai có link thì vẫn xem được nếu không kiểm tra.

## Đọc thêm

- [Broken Object Level Authorization](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/), OWASP
- [RFC 8725: dùng JWT an toàn](https://datatracker.ietf.org/doc/html/rfc8725)
