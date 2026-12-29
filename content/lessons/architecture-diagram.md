---
title: Sơ đồ ai cũng gật, mỗi người hiểu một kiểu
track: architecture
order: 12
pattern: C4 model
level: Cơ bản
scenario: Trên bảng có 12 ô vuông và 20 mũi tên. Mũi tên là gọi API, là dữ liệu chảy, hay là phụ thuộc?
symptom: Sơ đồ kiến trúc mỗi người hiểu một kiểu
decision: Mỗi sơ đồ trả lời một câu hỏi, ở một mức phóng to, và mũi tên nào cũng có chữ.
---

## Chuyện gì xảy ra

Một hình cố nói hết: máy chủ, class, bảng dữ liệu, cả người dùng. Ô "Order" là service, là module hay là bảng? Người vẽ biết, người xem thì đoán.

## Cách làm

Vẽ như xem bản đồ, phóng to từng mức. C4 có bốn mức, phần lớn đội chỉ cần hai mức đầu.

```flow
1. Ai dùng, nối với hệ thống nào -> *2. Có những ứng dụng và database nào -> 3. Bên trong một ứng dụng -> 4. Code
```

- **Mức 1** cho người ngoài đội kỹ thuật. Một ô là hệ thống của mình, xung quanh là người dùng và đối tác.
- **Mức 2** cho cả đội. Web, API, worker, Postgres, Redis, mỗi thứ một ô, ghi luôn công nghệ.
- **Mức 3** chỉ vẽ cho phần rắc rối.
- **Mức 4** thì đọc code cho nhanh.

Trước khi đưa cho người khác, tự soát:

1. Có tiêu đề nói rõ hình này về cái gì chưa?
2. Mỗi mũi tên có động từ chưa? "Đọc đơn hàng, HTTPS" thay vì một đường trống.
3. Màu và nét đứt có chú thích chưa?
4. Người mới vào nhìn hai phút có kể lại được không?

Lưu hình cạnh code, dạng chữ như Mermaid hoặc PlantUML. Đổi kiến trúc thì sửa trong cùng pull request.

## Được và mất

| Được | Mất |
| --- | --- |
| Đúng hình cho đúng người xem | Phải giữ hai, ba hình thay vì một |
| Hình đi cùng code, ít bị cũ | Vẽ bằng chữ thì khó căn đẹp |

## Tự kiểm tra

Trình bày cho giám đốc kinh doanh thì dùng hình nào?
- [x] Mức 1: người dùng, hệ thống của mình, các đối tác
- [ ] Mức 2: có đủ API, worker, Redis
- [ ] Mức 3: để thể hiện độ phức tạp
> Người nghe cần biết hệ thống nối với ai. Tên Redis không giúp họ quyết định gì.

## Đọc thêm

- [C4 model](https://c4model.com/), Simon Brown
