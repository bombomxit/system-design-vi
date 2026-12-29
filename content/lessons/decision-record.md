---
title: Sáu tháng sau, ai nhớ vì sao chọn Kafka?
track: architecture
order: 9
pattern: ADR (ghi quyết định)
level: Cơ bản
scenario: Người thiết kế đã nghỉ, cả nhóm không dám bỏ một thành phần vì không biết nó ở đó để làm gì.
symptom: Không ai nhớ vì sao làm vậy
decision: Mỗi quyết định khó đảo ngược có một trang ghi bối cảnh, lựa chọn và cái giá phải trả.
---

## Chuyện gì xảy ra

Code cho biết hệ thống đang làm gì. Nó không cho biết vì sao, và bạn đã bỏ những phương án nào. Thiếu phần đó, người sau chỉ còn hai cách: giữ nguyên vì sợ, hoặc đổi rồi dẫm lại đúng cái hố cũ.

## Cách làm

Viết một file Markdown ngắn, để cạnh code, đánh số tăng dần. Đủ bốn phần là dùng được:

```
# 7. Dùng hàng đợi trong Postgres, chưa dùng Kafka

Trạng thái: đang áp dụng
Bối cảnh: 40 việc nền mỗi giây, nhóm 5 người, chưa ai từng vận hành Kafka.
Quyết định: dùng bảng jobs và SELECT ... FOR UPDATE SKIP LOCKED.
Hệ quả: bớt một hệ thống phải trông. Xem lại khi vượt 1.000 việc mỗi giây.
```

Dòng cuối quan trọng nhất: khi nào thì quyết định này hết đúng.

Đổi ý thì viết bản mới và ghi "thay cho số 7". Đừng sửa bản cũ, vì lý do ngày đó vẫn có ích.

## Được và mất

| Được | Mất |
| --- | --- |
| Người mới hiểu nhanh | Mất 15 phút mỗi quyết định |
| Cãi nhau một lần rồi thôi | Viết quá nhiều thì không ai đọc |
| Biết lúc nào nên đổi | Phải nhớ đánh dấu bản đã bị thay |

Chỉ viết cho thứ khó đảo ngược: database, cách chia service, cách đăng nhập. Tên biến thì không cần.

## Tự kiểm tra

Quyết định cũ không còn đúng, nên làm gì với ADR đó?
- [ ] Xóa đi cho đỡ nhầm
- [ ] Sửa lại nội dung cho khớp hiện tại
- [x] Viết ADR mới và ghi rõ nó thay cho bản nào
> Bản cũ giải thích vì sao hệ thống từng như vậy. Mất nó là mất luôn bài học.

## Đọc thêm

- [Các mẫu ADR](https://adr.github.io/)
- [Fundamentals of Software Architecture](https://fundamentalsofsoftwarearchitecture.com/), Mark Richards và Neal Ford
