---
title: Đừng tách microservices chỉ vì code rối
track: architecture
order: 2
pattern: Modular monolith
level: Cơ bản
scenario: Nhóm sáu người muốn tách ứng dụng thành 15 service vì code ngày càng khó sửa.
symptom: Code rối, muốn tách service
decision: Chia module rõ ràng trong một ứng dụng trước, chỉ tách khi có lý do đo được.
---

## Chuyện gì xảy ra

Code rối là do ranh giới không rõ. Tách ra service mà ranh giới vẫn mờ, bạn được một mớ rối cũ cộng thêm mạng ở giữa. Một lời gọi hàm giờ có thể chậm, mất gói hoặc trả lời hai lần. Muốn thêm một ô nhập liệu, bạn sửa ba service và deploy theo đúng thứ tự.

Dấu hiệu rõ nhất: các service phải deploy cùng lúc mới chạy. Đó là khối cũ bị cắt nhỏ, vẫn dính nhau.

## Cách làm

Chia theo nghiệp vụ ngay trong một ứng dụng. Mỗi module giữ bảng riêng, module khác chỉ gọi qua hàm công khai.

```flow
Trình duyệt -> Một ứng dụng -> Postgres | Bắt đầu ở đây: một lần deploy, một transaction
Trình duyệt -> API -> *Thanh toán -> Database riêng | Tách khi module này thật sự cần sống riêng
```

Lý do tách đáng tin:

- Một phần cần tài nguyên khác hẳn, ví dụ xử lý video ăn CPU.
- Hai nhóm chờ nhau để được deploy, tuần nào cũng vậy.
- Một phần cần cách ly vì bảo mật hoặc vì hay sập.

## Được và mất

| | Một ứng dụng chia module | Microservices |
| --- | --- | --- |
| Đổi một tính năng | Một lần deploy | Có thể đụng nhiều service |
| Dữ liệu | Transaction bình thường | Phải dùng [saga](booking-saga.md), [outbox](outbox.md) |
| Tìm lỗi | Một log | Cần [theo vết request](observability.md) |
| Đội lớn | Dễ dẫm chân nhau | Mỗi nhóm tự deploy |

## Tự kiểm tra

Đâu là lý do tốt để tách một service?
- [ ] Code trong thư mục đó khó đọc
- [x] Phần xử lý ảnh cần nhiều CPU và làm chậm mọi tính năng khác
- [ ] Công ty lớn nào cũng làm vậy
> Nhu cầu tài nguyên khác nhau là thứ đo được. Code khó đọc thì sửa ranh giới trong ứng dụng trước.

## Đọc thêm

- [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html), Martin Fowler
- [Building Microservices](https://samnewman.io/books/building_microservices_2nd_edition/), Sam Newman
