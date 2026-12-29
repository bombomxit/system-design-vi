---
title: Bản sửa mới hơn lại bị bản cũ đè
track: data
order: 13
pattern: Clock skew (đồng hồ lệch)
level: Nâng cao
scenario: An sửa trên máy 1 lúc 10:00:05. Bình sửa sau đó, nhưng máy 2 chạy chậm ba giây nên ghi 10:00:03. Hệ thống giữ bản của An.
symptom: So thời gian giữa hai máy ra kết quả ngược
decision: Đừng dùng giờ của máy để quyết định ai trước ai sau. Dùng số phiên bản.
---

## Chuyện gì xảy ra

Mỗi máy một đồng hồ, và không cái nào đúng hẳn. Máy chủ có đồng bộ giờ thường lệch vài mili giây, máy cấu hình sai thì lệch cả phút. Điện thoại của khách thì khách chỉnh tay được.

Luật "bản sửa sau cùng thắng" nghe hợp lý. Nhưng "sau cùng" theo đồng hồ của ai?

## Cách làm

```flow
An đọc phiên bản 7 -> Sửa -> *Còn 7 không? -> Ghi thành 8
Bình đọc phiên bản 7 -> Sửa -> *Đã là 8 -> Báo Bình xem lại
```

Một câu lệnh là đủ:

```
UPDATE bai_viet SET noi_dung = $1, phien_ban = phien_ban + 1
WHERE id = $2 AND phien_ban = 7
```

Sửa được 0 dòng nghĩa là có người đã sửa trước. Trả mã 409 và cho người dùng thấy cả hai bản.

**Dùng giờ vào việc gì thì được?**

| Việc | Dùng gì |
| --- | --- |
| Ai sửa trước ai | Số phiên bản |
| Đo một việc mất bao lâu | Đồng hồ chỉ chạy tới, như `performance.now()` |
| Hiện "đăng lúc 10:05" | Giờ của database, một nơi duy nhất |
| Hết hạn sau 15 phút | Giờ máy chủ, chừa thêm ít giây |

Đo thời gian bằng `Date.now()` thì có ngày ra số âm, vì đồng hồ vừa bị chỉnh lùi.

Lưu giờ bằng `timestamptz`, đổi sang giờ Việt Nam lúc hiện ra. Riêng lịch hẹn trong tương lai thì lưu kèm tên múi giờ, vì luật đổi giờ của các nước có thể thay đổi.

## Được và mất

| Được | Mất |
| --- | --- |
| Không ai mất bài mà không biết | Phải làm màn hình cho lúc đụng nhau |
| Không phụ thuộc máy nào đúng giờ | Mỗi bảng thêm một cột |

## Tự kiểm tra

Đo thời gian chạy của một hàm bằng gì?
- [x] `performance.now()` trước và sau
- [ ] `Date.now()` trước và sau
- [ ] Giờ của database
> `Date.now()` nhảy theo mỗi lần chỉnh giờ. `performance.now()` chỉ chạy tới.

## Đọc thêm

- [performance.now()](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now), MDN
- [Date/Time Types](https://www.postgresql.org/docs/current/datatype-datetime.html), PostgreSQL
