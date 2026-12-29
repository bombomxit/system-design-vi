---
title: Muốn tắt một tính năng, phải deploy lại cả hệ thống
track: ops
order: 4
pattern: Cờ tính năng
level: Trung cấp
scenario: Tính năng gợi ý mới làm chậm trang chủ. Lùi bản thì mất luôn bốn bản sửa lỗi đi cùng nó.
symptom: Đưa code lên và mở tính năng dính vào nhau
decision: Đưa code lên lúc nào cũng được, mở cho ai và lúc nào là việc của cờ.
---

## Chuyện gì xảy ra

Một lần deploy mang theo mười thay đổi. Chín cái tốt, một cái hỏng. Lùi lại thì mất cả mười.

## Cách làm

```flow
Deploy, cờ tắt -> Mở cho đội mình -> *Mở cho 10% khách -> Mở hết -> Xóa cờ
```

```
if (await flags.enabled('goi-y-moi', { userId })) return renderNew()
return renderOld()
```

Có bốn loại cờ, sống lâu khác nhau:

| Loại | Để làm gì | Sống bao lâu |
| --- | --- | --- |
| Phát hành | Mở dần tính năng mới | Vài tuần rồi xóa |
| Công tắc khẩn | Tắt phần nặng khi quá tải | Lâu dài |
| Thử nghiệm | So hai cách, cách nào bán tốt hơn | Tới khi có kết quả |
| Gói dịch vụ | Khách trả tiền mới có | Mãi mãi, nên để trong phần phân quyền |

**Cờ không dọn là nợ.** Mười cờ bật tắt được là 1.024 tổ hợp, và không ai thử hết. Mỗi cờ phát hành phải có tên người chịu trách nhiệm và ngày xóa. Quá ngày thì CI nhắc.

**Dịch vụ cờ chết thì sao?** Mỗi cờ có giá trị mặc định ngay trong code. Nhớ giá trị gần nhất trong bộ nhớ, đừng hỏi qua mạng ở mỗi lần kiểm tra.

**Chia 10% phải cố định.** Băm mã khách ra số, dưới 10 thì bật. Dùng số ngẫu nhiên thì khách tải lại trang là thấy giao diện khác.

Cờ ở trình duyệt chỉ để ẩn hiện. Người dùng xem được và sửa được, nên quyền thật vẫn phải kiểm ở máy chủ.

## Được và mất

| Được | Mất |
| --- | --- |
| Tắt tính năng trong vài giây | Code có hai nhánh trong một thời gian |
| Gộp code sớm, đỡ xung đột | Quên dọn thì code rối dần |

## Tự kiểm tra

Tính năng đã mở cho 100% khách được một tháng và chạy ổn. Làm gì với cờ?
- [x] Xóa cờ và xóa nhánh code cũ
- [ ] Giữ lại phòng khi cần
- [ ] Đổi thành công tắc khẩn
> Nhánh cũ đã một tháng không ai chạy. Tới lúc bật lại thì nhiều khả năng nó cũng hỏng.

## Đọc thêm

- [Feature Toggles](https://martinfowler.com/articles/feature-toggles.html), Pete Hodgson
