---
title: Ba nhóm làm ra đúng ba service
track: architecture
order: 13
pattern: Định luật Conway
level: Trung cấp
scenario: Kiến trúc vẽ bốn service theo nghiệp vụ. Một năm sau chạy thật là ba cái, đúng bằng số nhóm.
symptom: Tính năng nào cũng phải chờ nhóm khác
decision: Xếp nhóm theo mảng nghiệp vụ trước, kiến trúc sẽ đi theo.
---

## Chuyện gì xảy ra

Công ty có nhóm giao diện, nhóm backend và nhóm database. Muốn thêm một ô nhập thì mở ba phiếu cho ba nhóm và chờ ba lượt. Hệ thống cũng tự chia thành ba tầng như vậy, vì người ta tự nhiên đặt ranh giới ở chỗ khó nói chuyện nhất.

Mel Conway viết điều này từ năm 1968: tổ chức nào thiết kế hệ thống cũng tạo ra bản thiết kế giống cách tổ chức đó trao đổi với nhau.

## Cách làm

Dùng nó thay vì chống lại nó. Muốn có bốn mảng nghiệp vụ độc lập thì lập bốn nhóm, mỗi nhóm đủ người làm trọn một tính năng.

```flow
Phiếu -> Nhóm giao diện -> Nhóm backend -> *Nhóm database | Chờ ba lượt
Phiếu -> *Nhóm đơn hàng: đủ cả ba kỹ năng | Tự làm, tự deploy
```

- **Một service một chủ.** Hai nhóm cùng sở hữu thì không nhóm nào chịu trách nhiệm.
- **Nhóm nào làm ra thì nhóm đó trực.** Ai bị gọi lúc 2 giờ sáng sẽ tự viết code khác đi.
- **Việc nặng dùng chung giao cho nhóm nền tảng**, ví dụ CI và giám sát. Họ làm công cụ tự phục vụ, không làm hộ. Xem [đường đi có sẵn](golden-path.md).

Đội bạn chỉ có năm người? Vậy một service là đủ. Số service nhiều hơn số người thì chỉ thêm việc trông.

## Được và mất

| Được | Mất |
| --- | --- |
| Tính năng xong trong một nhóm | Mỗi nhóm phải có đủ kỹ năng |
| Ranh giới code khớp ranh giới người | Cách làm giữa các nhóm dễ lệch nhau |
| Biết gọi ai khi có sự cố | Đổi cơ cấu người khó hơn đổi code |

## Tự kiểm tra

Muốn tách phần thanh toán thành service riêng, nên làm gì trước?
- [ ] Tạo repo mới
- [ ] Chọn ngôn ngữ mới
- [x] Có một nhóm nhận trọn phần thanh toán
> Không có chủ thì repo mới vẫn do mọi người cùng sửa, và nó sẽ dính lại như cũ.

## Đọc thêm

- [Conway's Law](https://martinfowler.com/bliki/ConwaysLaw.html), Martin Fowler
- [Team Topologies](https://teamtopologies.com/key-concepts), các kiểu nhóm và cách làm việc với nhau
