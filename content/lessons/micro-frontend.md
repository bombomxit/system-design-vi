---
title: Năm nhóm sửa chung một trang web
track: microservices
order: 14
pattern: Micro frontend
level: Nâng cao
scenario: Backend đã tách năm service, giao diện vẫn một khối. Nhóm nào muốn lên bản mới cũng phải chờ bốn nhóm kia.
symptom: Backend deploy riêng được, giao diện thì không
decision: Tách giao diện theo trang trước. Chỉ ghép nhiều mảnh trong một trang khi thật sự cần.
---

## Chuyện gì xảy ra

Tách backend xong, chỗ chờ nhau dời lên giao diện. Năm nhóm cùng một repo, cùng một lần build 12 phút, cùng một lịch phát hành.

## Cách làm

Đi từ cách nhẹ nhất:

```flow
1. Một repo, chia thư mục theo nhóm -> *2. Mỗi nhóm một nhóm trang -> 3. Nhiều mảnh trong một trang
```

1. **Một repo, chia theo tính năng.** Mỗi thư mục có chủ, build chỉ chạy phần thay đổi. Phần lớn đội dừng ở đây là đủ.
2. **Mỗi nhóm một cụm trang.** `/orders` do một ứng dụng phục vụ, `/reports` do ứng dụng khác. Chuyển trang thì tải lại, đổi lại hai bên không dính gì nhau.
3. **Ghép mảnh trong một trang.** Khung chung tải từng mảnh lúc chạy. Mạnh nhất và nhiều rắc rối nhất.

Dùng cách 3 thì phải trả lời trước:

- React tải một lần hay năm lần? Năm nhóm năm phiên bản thì khách tải nặng gấp mấy.
- Nút bấm có giống nhau không? Cần một bộ giao diện chung, có phiên bản.
- Một mảnh hỏng thì sao? Bọc từng mảnh lại để phần còn lại vẫn chạy.
- Các mảnh nói chuyện bằng gì? Càng ít càng tốt: địa chỉ trang và vài sự kiện.

## Được và mất

| Được | Mất |
| --- | --- |
| Nhóm nào xong nhóm đó lên | Trang dễ nặng và dễ lệch kiểu |
| Hỏng một mảnh không mất cả trang | Chạy thử cả trang trên máy khó hơn |

## Tự kiểm tra

Hai nhóm làm hai khu riêng: bán hàng và quản trị. Tách thế nào?
- [ ] Ghép mảnh trong một trang
- [ ] Giữ nguyên một khối
- [x] Hai ứng dụng, hai địa chỉ
> Người dùng hiếm khi qua lại giữa hai khu, nên tải lại trang không phiền ai. Đây là cách tách rẻ nhất.

## Đọc thêm

- [Micro Frontends](https://martinfowler.com/articles/micro-frontends.html), Cam Jackson
