---
title: Tách tám service, vẫn phải deploy cùng lúc
track: microservices
order: 3
pattern: Distributed monolith
level: Trung cấp
scenario: Mỗi lần ra bản mới, tám service phải lên đúng thứ tự trong một đêm. Lùi một cái thì cả tám cùng lùi.
symptom: Các service phải deploy cùng nhau, đúng thứ tự
decision: Thước đo duy nhất là deploy riêng được hay không. Không được thì gộp lại hoặc sửa hợp đồng.
---

## Chuyện gì xảy ra

Code đã chia, nhưng thay đổi thì chưa. Bạn trả giá cho mạng chậm, log rải rác và tám pipeline, mà vẫn chờ nhau như hồi còn một khối.

Bốn dấu hiệu hay gặp:

- Service này đọc thẳng bảng của service kia.
- Dùng chung một thư viện chứa model nghiệp vụ, đổi model là cả tám phải build lại.
- Một thao tác của khách đi qua năm lời gọi nối tiếp.
- Test chỉ chạy được khi bật đủ tám service.

## Cách làm

Mở lịch sử deploy ba tháng gần nhất, đánh dấu những service luôn lên cùng ngày.

```flow
Luôn lên cùng nhau -> *Gộp lại thành một
Chỉ dính vì dữ liệu -> *Đổi sang API hoặc sự kiện
Chỉ dính vì thư viện chung -> *Tách model, giữ lại phần tiện ích
```

Gộp lại không phải thất bại. Hai service lúc nào cũng đổi cùng nhau thì vốn là một.

Thư viện chung vẫn dùng được cho thứ ít đổi như ghi log hay đọc cấu hình. Đừng để luật nghiệp vụ trong đó, vì mỗi service lên phiên bản vào một ngày khác nhau và sẽ có lúc hai nơi tính hai kiểu.

## Được và mất

| Được | Mất |
| --- | --- |
| Bớt service là bớt chỗ hỏng | Phải thừa nhận lần tách trước chưa đúng |
| Deploy riêng được thật | Mất công sửa hợp đồng một lần |

## Tự kiểm tra

Cách nhanh nhất để biết mình có monolith phân tán?
- [ ] Đếm số service
- [x] Thử deploy một service vào giữa tuần, không báo ai
- [ ] Xem các service có chung ngôn ngữ không
> Không dám làm, hoặc làm xong có service khác hỏng, thì câu trả lời đã rõ.

## Đọc thêm

- [Building Microservices](https://samnewman.io/books/building_microservices_2nd_edition/), Sam Newman
