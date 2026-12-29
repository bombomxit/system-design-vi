---
title: Số dư sai, không ai biết sai từ hôm nào
track: data
order: 10
pattern: Event sourcing
level: Nâng cao
scenario: Ví khách còn 120.000 đồng, khách nói phải là 320.000. Bảng chỉ có con số cuối cùng.
symptom: Chỉ biết giá trị hiện tại, không biết vì sao ra số đó
decision: Lưu từng thay đổi thành một dòng không sửa được, số dư là kết quả cộng lại.
---

## Chuyện gì xảy ra

`UPDATE vi SET so_du = 120000` xóa luôn quá khứ. Muốn trả lời khách thì phải lục log, mà log giữ có 14 ngày.

## Cách làm

Ngân hàng đã làm thế này từ hàng trăm năm trước: ghi sổ, không tẩy xóa.

```flow
Nạp 500.000 -> Mua 180.000 -> Hoàn 50.000 -> Mua 250.000 -> *Số dư: 120.000
```

Bốn dòng đó là sự thật. Con số 120.000 chỉ là kết quả tính ra: 500 trừ 180, cộng 50, trừ 250.

- **Chỉ thêm, không sửa.** Ghi nhầm thì thêm một dòng điều chỉnh, có lý do và người làm.
- **Đọc nhanh nhờ ảnh chụp.** Cứ 100 dòng lưu lại số dư một lần. Tính tiếp từ đó, khỏi cộng lại từ đầu.
- **Chặn ghi đè.** Mỗi dòng có số thứ tự trong ví. Hai yêu cầu cùng ghi dòng số 5 thì chỉ một cái được, nhờ ràng buộc `UNIQUE (vi_id, so_thu_tu)`.
- **Đặt tên theo nghiệp vụ.** "Đã hoàn tiền" nói được nhiều hơn "Đã cập nhật số dư".

**Cái giá lớn nhất là thời gian.** Dòng ghi hôm nay thì năm năm sau code vẫn phải đọc được. Đổi khuôn thì phải biết đọc cả khuôn cũ. Và khi khách yêu cầu xóa dữ liệu cá nhân, sổ không cho xóa, nên đừng để tên và số điện thoại trong đó, chỉ để mã khách.

Đa số hệ thống không cần dùng cho mọi thứ. Ví tiền, kho, điểm thưởng thì đáng. Hồ sơ người dùng thì một bảng lịch sử thay đổi là đủ.

## Được và mất

| Được | Mất |
| --- | --- |
| Trả lời được "vì sao ra số này" | Khó hơn hẳn so với một câu UPDATE |
| Tính lại được khi phát hiện lỗi | Khuôn cũ phải đọc được mãi |
| Xem được số dư ở bất kỳ ngày nào | Truy vấn danh sách cần thêm bảng đọc |

## Tự kiểm tra

Phát hiện một dòng ghi sai số tiền từ tuần trước. Sửa thế nào?
- [ ] UPDATE dòng đó cho đúng
- [ ] Xóa rồi ghi lại
- [x] Thêm một dòng điều chỉnh có lý do
> Sửa dòng cũ thì báo cáo tuần trước không còn khớp với sổ, và không ai biết vì sao.

## Đọc thêm

- [Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html), Martin Fowler
