---
title: Mật khẩu database nằm trong git từ hai năm trước
track: security
order: 3
pattern: Quản lý bí mật
level: Trung cấp
scenario: Một repo vừa chuyển sang công khai. Trong lịch sử có file .env. Mật khẩu đó vẫn đang dùng.
symptom: Không dám đổi mật khẩu vì không biết nơi nào đang dùng
decision: Lộ thì đổi ngay, xóa khỏi git không đủ. Làm sao để đổi là việc thường ngày.
---

## Chuyện gì xảy ra

Xóa file ở commit mới thì commit cũ vẫn còn. Có những con bot quét GitHub liên tục, nên từ lúc công khai tới lúc bị thử có khi chỉ vài phút.

Không ai đổi mật khẩu suốt hai năm vì nó nằm ở 11 chỗ, và không ai nhớ đủ 11 chỗ đó.

## Cách làm

**Đã lộ thì làm theo thứ tự này:**

```flow
Đổi bí mật -> *Kiểm tra log truy cập -> Dọn lịch sử git -> Tìm vì sao lọt
```

Đổi trước tiên. Dọn lịch sử là việc sau cùng, vì ai cần thì đã chép rồi.

**Đổi mà không sập** cần hai bí mật cùng sống một lúc:

1. Tạo tài khoản database thứ hai, quyền y hệt.
2. Chuyển từng service sang tài khoản mới.
3. Nhìn log thấy tài khoản cũ không còn ai dùng.
4. Khóa tài khoản cũ.

Lần sau đổi ngược lại. Làm mỗi quý thì tới lúc khẩn cấp không ai run tay.

**Chỗ để bí mật:**

- Trong kho chuyên dụng như Vault hoặc Secrets Manager. Ứng dụng đọc lúc khởi động.
- Mỗi service một tài khoản riêng, quyền vừa đủ. Lộ một cái thì biết ngay từ đâu.
- Tốt nhất là loại tự hết hạn sau một giờ, khỏi phải nhớ đổi.
- Không nằm trong image Docker. Xóa ở lớp sau thì lớp trước vẫn còn.
- Không in ra log, kể cả khi báo lỗi kết nối.

Chặn từ đầu bằng một công cụ quét chạy trước khi commit và trong CI, ví dụ gitleaks.

## Được và mất

| Được | Mất |
| --- | --- |
| Lộ thì xử lý xong trong vài phút | Thêm một kho bí mật phải luôn sống |
| Biết ai dùng bí mật nào | Lập trình viên thêm một bước khi chạy trên máy |

## Tự kiểm tra

Vừa lỡ đẩy khóa API lên repo công khai. Việc đầu tiên?
- [x] Thu hồi khóa đó và tạo khóa mới
- [ ] Xóa commit và đẩy đè
- [ ] Chuyển repo sang riêng tư
> Từ lúc đẩy lên, coi như đã có người chép. Chỉ thu hồi mới làm bản chép đó vô dụng.

## Đọc thêm

- [Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html), OWASP
- [gitleaks](https://github.com/gitleaks/gitleaks), quét bí mật trong git
