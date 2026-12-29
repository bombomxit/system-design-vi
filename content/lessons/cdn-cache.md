---
title: Deploy xong, khách vẫn thấy bản cũ
track: scale
order: 3
pattern: CDN và cache trình duyệt
level: Cơ bản
scenario: Sửa lỗi gấp lúc trưa. Tới chiều vẫn có khách báo lỗi đó, trừ khi họ bấm Ctrl+F5.
symptom: Khách thấy bản cũ sau khi đã deploy
decision: File có mã băm trong tên thì nhớ cả năm. Trang HTML thì luôn hỏi lại.
---

## Chuyện gì xảy ra

Trình duyệt và CDN nhớ file để lần sau khỏi tải. Nhớ nhầm thứ thì bạn không có cách nào gọi điện cho từng trình duyệt để bảo chúng quên đi.

## Cách làm

Chia làm hai loại, mỗi loại một luật.

```flow
index.html -> *Luôn hỏi lại -> app.3f9c.js -> *Nhớ một năm
```

| File | Header | Vì sao |
| --- | --- | --- |
| `app.3f9c.js`, ảnh có mã băm | `max-age=31536000, immutable` | Nội dung đổi thì tên đổi |
| `index.html` | `no-cache` | Nó trỏ tới tên file mới |
| API trả dữ liệu riêng | `private, no-store` | Không ai được giữ hộ |
| API công khai, ít đổi | `s-maxage=60, stale-while-revalidate=300` | CDN giữ một phút, đỡ cho máy chủ |

`no-cache` không có nghĩa là cấm nhớ. Nó có nghĩa là nhớ, nhưng phải hỏi lại trước khi dùng. Muốn cấm thì dùng `no-store`.

**Giữ file cũ thêm vài ngày.** Khách đang mở trang từ sáng, chiều bấm sang trang khác thì trình duyệt vẫn đòi `app.3f9c.js`. Xóa ngay lúc deploy là họ trắng màn hình.

**Lỗi nguy hiểm nhất** là để CDN nhớ trang có thông tin riêng. Khách sau mở ra và thấy tên, địa chỉ của khách trước. Mặc định cho mọi API là `no-store`, chỗ nào chắc chắn công khai mới mở ra.

## Được và mất

| Được | Mất |
| --- | --- |
| Lần sau mở gần như tức thì | Đặt sai header thì rất khó thu hồi |
| Máy chủ nhẹ hẳn | Lỗi chỉ gặp ở vài khách, khó tái hiện |

## Tự kiểm tra

File nào không nên cho nhớ một năm?
- [ ] `logo.8a1d.svg`
- [ ] `app.3f9c.js`
- [x] `index.html`
> `index.html` không đổi tên khi nội dung đổi. Nhớ nó một năm thì khách không bao giờ biết có bản mới.

## Đọc thêm

- [HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching), MDN
