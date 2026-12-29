---
title: Gõ một chữ, database chạy một truy vấn
track: design
order: 8
pattern: Gợi ý tìm kiếm (autocomplete)
level: Trung cấp
scenario: Ô tìm kiếm gọi máy chủ sau mỗi phím. Khách gõ "điện thoại" là mười truy vấn LIKE '%...%'.
symptom: Ô gợi ý chậm hơn tốc độ gõ
decision: Tính sẵn mười gợi ý cho mỗi đoạn đầu, và chờ khách ngừng gõ một nhịp rồi mới gọi.
---

## Chuyện gì xảy ra

`LIKE '%dien%'` phải quét cả bảng, vì index thường chỉ giúp khi biết phần đầu. Mà gợi ý hiện sau 500 ms thì khách đã gõ xong rồi.

## Cách làm

Phần lớn người ta gõ giống nhau. Vậy tính trước.

```flow
Nhật ký tìm kiếm ~> Đếm mỗi giờ ~> *Bảng: đoạn đầu và 10 gợi ý
Khách gõ "die" -> *Bảng tính sẵn -> 10 gợi ý | Một lần đọc theo khóa
```

Khóa là `die`, giá trị là mười cụm hay được tìm nhất bắt đầu bằng `die`. Đọc một dòng là xong. Chỉ cần lưu tới khoảng 10 ký tự đầu, dài hơn thì ít người gõ.

**Phía trình duyệt làm được nhiều nhất:**

- Chờ 150 ms sau phím cuối rồi mới gọi.
- Hủy lời gọi cũ khi có phím mới. Không hủy thì kết quả của "di" có thể tới sau và đè lên kết quả của "dien".
- Nhớ lại kết quả đã hỏi. Khách xóa một chữ thì không cần gọi lại.

**Tiếng Việt:** lưu thêm bản bỏ dấu làm khóa. Gõ `dien thoai` vẫn ra "điện thoại". Nhớ đổi cả `đ` thành `d`, vì hàm bỏ dấu thông thường không đụng tới chữ này.

**Lọc trước khi hiện.** Gợi ý lấy từ người dùng thì sẽ có từ tục và cả số điện thoại. Chỉ giữ cụm có nhiều người khác nhau tìm, và có danh sách chặn sửa được ngay.

Danh mục vài chục nghìn sản phẩm thì chưa cần tự làm. Một công cụ tìm kiếm có sẵn như Meilisearch, hoặc `pg_trgm` trong Postgres, là đủ.

## Được và mất

| Được | Mất |
| --- | --- |
| Trả lời trong vài mili giây | Từ mới nổi phải chờ lần tính sau |
| Database chính không bị đụng tới | Thêm một bảng và một việc chạy định kỳ |

## Tự kiểm tra

Khách gõ nhanh, gợi ý cuối cùng hiện ra lại là của chữ gõ trước đó. Vì sao?
- [ ] Cache bị cũ
- [ ] Database trả sai
- [x] Lời gọi cũ về sau và đè lên lời gọi mới
> Mạng không đảm bảo thứ tự về. Hủy lời gọi cũ, hoặc bỏ kết quả không khớp với chữ đang có trong ô.

## Đọc thêm

- [pg_trgm](https://www.postgresql.org/docs/current/pgtrgm.html), PostgreSQL
- [AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController), MDN
