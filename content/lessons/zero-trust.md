---
title: Vào được mạng trong là gọi được mọi thứ
track: security
order: 4
pattern: Zero trust và mTLS
level: Nâng cao
scenario: Một trang giới thiệu cũ bị chiếm. Từ đó kẻ xấu gọi thẳng API trả lương, vì API đó tin mọi lời gọi nội bộ.
symptom: API nội bộ không kiểm tra ai đang gọi
decision: Nằm trong mạng không có nghĩa là đáng tin. Mỗi lời gọi phải tự chứng minh mình là ai.
---

## Chuyện gì xảy ra

Cách nghĩ cũ: ngoài là xấu, trong là tốt, ở giữa có tường lửa. Chỉ cần một ứng dụng bên trong bị chiếm là hết tường.

## Cách làm

Mỗi lời gọi nội bộ phải trả lời được ba câu:

```flow
Service nào đang gọi? -> Thay mặt người dùng nào? -> *Cặp này được làm việc này không?
```

**Service nào?** TLS thường chỉ kiểm tra máy chủ. mTLS kiểm tra cả hai phía: mỗi service có chứng chỉ riêng và phải trình ra. Chứng chỉ sống vài giờ rồi tự đổi. Làm tay thì không nổi, nên thường để [service mesh](service-mesh.md) hoặc một công cụ cấp chứng chỉ lo.

**Người dùng nào?** Chuyển tiếp token của khách, và service nhận tự kiểm chữ ký. Đừng tin một header `X-User-Id: 42` trơ trọi, ai cũng gõ được.

**Được làm gì?** Mặc định cấm hết, mở từng đường. "Đơn hàng được gọi Thanh toán ở `POST /charges`" là một luật. Trang giới thiệu không có luật nào tới API trả lương, nên bị chặn.

Chưa có gì trong tay thì đi từng bước, mỗi bước đều có ích ngay:

1. Bắt đăng nhập ở mọi trang quản trị nội bộ.
2. Mỗi service một tài khoản database riêng.
3. Chặn đường mạng giữa những service không cần gặp nhau.
4. Rồi mới tới mTLS.

mTLS chỉ chứng minh **ai** đang gọi. Nó không biết người dùng này có được xem đơn kia không.

## Được và mất

| Được | Mất |
| --- | --- |
| Chiếm một service không chiếm được tất cả | Mỗi đường gọi mới phải khai báo |
| Log ghi rõ ai gọi ai | Chứng chỉ hết hạn là một kiểu sự cố mới |

## Tự kiểm tra

Đã bật mTLS cho mọi service. API đơn hàng còn cần kiểm tra quyền của người dùng không?
- [ ] Không, đường truyền đã an toàn
- [x] Có, mTLS chỉ cho biết service nào đang gọi
- [ ] Chỉ cần kiểm tra ở gateway
> Service đúng vẫn có thể chuyển yêu cầu của một người đang xem đơn của người khác.

## Đọc thêm

- [NIST SP 800-207: Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final)
