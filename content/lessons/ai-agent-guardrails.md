---
title: Cho AI tự sửa code mà không mất ngủ
track: ops
order: 4
pattern: Rào chắn cho AI agent
level: Trung cấp
scenario: Cả nhóm dùng AI viết code hằng ngày, và có người vừa để nó chạy lệnh trên database thật.
symptom: Giao việc cho AI mà không dám rời mắt
decision: Việc không lấy lại được thì chặn hẳn bằng cấu hình, phần còn lại để test và người duyệt lo.
---

## Chuyện gì xảy ra

Dặn AI "đừng đụng production" trong prompt chỉ là lời nhắc. Phần lớn lần nó nghe, nhưng bạn cần thứ đúng trong mọi lần. Ngược lại, bắt người bấm duyệt từng lệnh thì sau một giờ ai cũng bấm "đồng ý" mà không đọc.

## Cách làm

Hỏi một câu cho mỗi loại hành động: làm sai một lần thì có lấy lại được không?

```flow
Sửa code trên nhánh -> Test -> *Người duyệt -> Production | Lấy lại được: cho làm, kiểm tra sau
Xóa database, đẩy đè, gửi email -> *Bị chặn | Không lấy lại được: chặn bằng quyền
```

- **Chặn ở nơi AI không sửa được.** Máy của AI không có mật khẩu production. Nhánh chính không cho đẩy thẳng.
- **Chạy trong hộp cát.** Lệnh chỉ đọc được thư mục dự án và chỉ gọi được vài tên miền. Một gói thư viện xấu cũng không gửi được file `.env` ra ngoài.
- **Viết test trước.** Bạn duyệt vài test ngắn thay vì đọc hết phần thay đổi. Đổi file test phải có người duyệt, vì AI có thể sửa test cho qua.
- **Bắt đưa bằng chứng.** Yêu cầu kết quả chạy thật, đừng nhận câu "đã xong".
- **Người khác soát.** Một phiên AI mới, chưa thấy lý lẽ của phiên viết code, dễ tìm ra lỗi hơn. Phần rủi ro cao vẫn cần người đọc.

## Được và mất

| Được | Mất |
| --- | --- |
| Giao được việc dài | Mất công dựng quyền và hộp cát lúc đầu |
| Lỗi nằm trong vùng sửa được | CI phải tốt, vì nó là người gác chính |
| Người chỉ đọc phần quan trọng | Phải chọn đúng đâu là phần quan trọng |

## Tự kiểm tra

Cách nào chắc nhất để AI không xóa database production?
- [ ] Viết hoa câu "KHÔNG ĐƯỢC XÓA" trong prompt
- [x] Không cho máy chạy AI có quyền vào production
- [ ] Bấm duyệt từng lệnh
> Prompt là lời nhắc, người duyệt thì mệt. Không có quyền thì không xóa được.

## Đọc thêm

- [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/), Lydia Hallie
