---
title: Nút "Đăng nhập với Google" đưa token cho ai?
track: security
order: 2
pattern: OAuth 2.0 và OpenID Connect
level: Trung cấp
scenario: Bạn chép một đoạn mẫu trên mạng. Đăng nhập được, nhưng token nằm ngay trên thanh địa chỉ.
symptom: Đăng nhập qua bên thứ ba chạy được nhưng không chắc an toàn
decision: Dùng luồng mã ủy quyền kèm PKCE. Trình duyệt chỉ cầm mã dùng một lần, máy chủ đổi lấy token.
---

## Chuyện gì xảy ra

Thanh địa chỉ bị ghi lại ở lịch sử trình duyệt, ở log máy chủ và cả trong tiện ích mở rộng. Token nằm đó thì coi như đã đưa cho nhiều người.

## Cách làm

```flow
Trình duyệt -> Google: đăng nhập, đồng ý -> *Mã dùng một lần -> Máy chủ của bạn
Máy chủ của bạn -> Google: đổi mã lấy token -> *Tạo phiên đăng nhập -> Cookie
```

Mã bị lộ thì cũng khó dùng, vì đổi mã cần thêm một chuỗi bí mật mà chỉ bên bắt đầu đăng nhập mới có. Phần đó gọi là PKCE.

**Hai loại token, đừng lẫn:**

| | ID token | Access token |
| --- | --- | --- |
| Trả lời câu | Người này là ai | Được làm gì với API nào |
| Ai đọc | Ứng dụng của bạn | API nhận nó |
| Dùng sai | Gửi ID token để gọi API | Dùng access token để kết luận ai đang đăng nhập |

**Danh sách phải kiểm tra:**

- `state` lúc về phải khớp với lúc đi, để người khác không ghép phiên của họ vào khách của bạn.
- Địa chỉ quay về phải khớp từng ký tự với địa chỉ đã đăng ký.
- Kiểm chữ ký, `iss`, `aud`, `exp` của ID token.
- Nối tài khoản bằng `sub`, không bằng email. Email đổi chủ được.
- Chỉ xin quyền thật sự cần. Xin đọc hết hộp thư chỉ để lấy tên thì khách sẽ bấm Hủy.

Đừng tự viết từ đầu, hãy dùng thư viện có người bảo trì. Biết luồng để cấu hình đúng và để đọc được lỗi.

Đăng nhập xong mới là bước một. Người này có được xem đơn số 501 không là [chuyện khác](jwt-and-ownership.md).

## Được và mất

| Được | Mất |
| --- | --- |
| Không phải giữ mật khẩu của khách | Bên kia sập thì khách không vào được |
| Có sẵn xác thực hai lớp của họ | Phải xử lý một người có nhiều cách đăng nhập |

## Tự kiểm tra

Dùng gì để nhận ra cùng một người ở lần đăng nhập sau?
- [ ] Email
- [ ] Tên hiển thị
- [x] Mã `sub` cùng với nơi cấp
> `sub` không đổi và không cấp lại cho người khác. Email công ty có thể được giao cho nhân viên mới.

## Đọc thêm

- [RFC 9700: thực hành an toàn cho OAuth 2.0](https://datatracker.ietf.org/doc/html/rfc9700)
- [OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html)
