# Thêm bài và thêm link

Toàn bộ nội dung nằm trong `content/`. Bạn không cần sửa code.

| Muốn thêm | Sửa ở đâu |
| --- | --- |
| Bài học | `content/lessons/ten-bai.md`, tạo bằng `bun run new "Tên bài" --track data` |
| Link | `content/resources.json`, thêm bằng `bun run add <link>` |
| Thuật ngữ | `content/glossary.md`, mỗi từ một dòng |
| Bài đi kèm một cuốn sách | `content/books.json`, chủ đề viết bằng lời của bạn rồi ghi tên các bài liên quan |
| Môn | `content/tracks.json`, mỗi môn có một màu cho nền sáng và một màu cho nền tối |

## Mẫu một bài

```markdown
---
title: Đơn đã lưu, email không bao giờ tới
track: data
order: 2
pattern: Transactional outbox
level: Nâng cao
scenario: Một câu kể tình huống.
symptom: Lưu xong nhưng sự kiện bị mất
decision: Một câu chốt cách làm.
---

## Chuyện gì xảy ra
## Cách làm
## Được và mất
## Tự kiểm tra
## Đọc thêm
```

- `track`: `architecture`, `microservices`, `design`, `scale`, `data`, `reliability`, `security` hoặc `ops`.
- `pattern`: tên người ta hay gõ khi tra, ví dụ `Saga`, `Circuit breaker`. Đây là chữ hiện đầu tiên trong mục lục.
- `level`: `Cơ bản`, `Trung cấp` hoặc `Nâng cao`.
- `symptom`: câu người ta sẽ gõ khi gặp chuyện, dùng cho trang "Đang gặp gì?".
- Dẫn sang bài khác bằng tên file: `[saga](booking-saga.md)`.

## Vẽ sơ đồ

````markdown
```flow
Trình duyệt -> API -> *Postgres | Ghi chú nằm sau dấu gạch đứng
API ~> Worker | Dấu ngã là chạy nền
```
````

`->` là gọi và chờ. `~>` là chạy nền. Dấu `*` tô đậm khối cần chú ý. Mỗi dòng nên có tối đa năm khối.

## Câu hỏi

```markdown
## Tự kiểm tra

Câu hỏi?
- [ ] Lựa chọn sai
- [x] Lựa chọn đúng
> Vì sao đúng.
```

## Viết sao cho dễ đọc

- Mở bằng sự cố, chưa nhắc tới pattern.
- Câu ngắn, có con số cụ thể. Con số phải tính lại được.
- Nói cả cái mất, không chỉ cái được.
- Viết bằng lời của bạn. Không chép hay dịch nguyên văn sách và khóa học có bản quyền.
- Dẫn link về tài liệu gốc của tác giả, không dẫn tới bản sao hoặc bản dịch lậu.
