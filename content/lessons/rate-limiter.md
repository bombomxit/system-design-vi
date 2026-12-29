---
title: Một khách gọi API 5.000 lần mỗi phút
track: design
order: 3
pattern: Rate limiter
level: Trung cấp
scenario: Script của một đối tác bị lỗi vòng lặp. Mười phút sau, mọi khách khác đều thấy trang chậm.
symptom: Một người dùng quá nhiều làm mọi người khác chậm theo
decision: Cho mỗi khách một xô token, hết token thì trả 429 kèm thời gian chờ.
---

## Chuyện gì xảy ra

Không ai tấn công. Chỉ là một vòng lặp quên điều kiện dừng. Nhưng máy chủ không phân biệt được, nó phục vụ ai tới trước, và người tới trước luôn là cái script đó.

## Cách làm

Mỗi khách có một xô chứa tối đa 100 token, mỗi giây rót thêm 10. Mỗi lời gọi lấy một token.

```flow
Yêu cầu -> *Còn token? -> Cho qua, trừ một
Yêu cầu -> *Hết token? -> Trả 429, ghi rõ chờ bao lâu
```

Xô token cho phép gọi dồn 100 lần rồi chậm lại, đúng với cách người thật dùng app: mở trang là gọi một loạt.

Cách đếm theo phút đơn giản hơn nhưng có lỗ hổng. Giới hạn 100 mỗi phút, khách gọi 100 lần ở giây 59 và 100 lần nữa ở giây 61. Vậy là 200 lần trong hai giây.

**Có nhiều máy chủ thì đếm ở đâu?** Đếm trong bộ nhớ từng máy thì bốn máy cho qua gấp bốn. Để bộ đếm ở Redis, và gộp đọc với trừ vào một script Lua. Tách làm hai lệnh thì hai yêu cầu tới cùng lúc sẽ cùng thấy còn một token.

**Redis chết thì sao?** Thường nên cho qua hết và báo động. Chặn hết thì bạn vừa tự làm sập mình. Riêng trang đăng nhập thì ngược lại, nên chặn.

Đặt giới hạn theo tài khoản hoặc khóa API. Theo IP thì cả một văn phòng dùng chung mạng sẽ bị phạt cùng nhau.

## Được và mất

| Được | Mất |
| --- | --- |
| Một người lỗi không kéo mọi người theo | Thêm một lần gọi Redis mỗi yêu cầu |
| Khách biết khi nào thử lại | Phải chọn con số và giải thích cho đối tác |

## Tự kiểm tra

Trả lời gì cho khách khi hết token?
- [ ] Mã 500
- [ ] Giữ yêu cầu lại, chờ tới lượt
- [x] Mã 429 kèm header `Retry-After`
> Mã 429 nói đúng chuyện đang xảy ra, và thư viện tử tế sẽ tự chờ. Giữ lại thì chính bạn hết kết nối.

## Đọc thêm

- [RFC 6585: mã 429](https://datatracker.ietf.org/doc/html/rfc6585)
- [Scaling your API with rate limiters](https://stripe.com/blog/rate-limiters), Stripe
