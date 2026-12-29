---
title: Hệ thống cũ gọi khách hàng là "KH_LOAI_2"
track: microservices
order: 10
pattern: Anti-corruption layer
level: Trung cấp
scenario: Nối với phần mềm kế toán từ 15 năm trước. Sau ba tháng, `KH_LOAI_2` xuất hiện khắp code mới.
symptom: Tên và luật kỳ quặc của hệ thống ngoài tràn vào code mình
decision: Dựng một lớp phiên dịch ở ranh giới. Bên trong chỉ nói ngôn ngữ của mình.
---

## Chuyện gì xảy ra

Hệ thống ngoài có cách đặt tên và luật riêng: ngày ghi kiểu `31122026`, số tiền là chữ, khách xóa rồi vẫn trả về với cờ `D`. Dùng thẳng thì mọi hàm bên trong phải biết những chuyện đó. Khi họ nâng cấp, bạn sửa 50 chỗ.

## Cách làm

```flow
Code của mình -> *Lớp phiên dịch -> Kế toán cũ
Kế toán cũ -> *Lớp phiên dịch -> Khách hàng, Hóa đơn | Đổi tên, đổi kiểu, chặn dữ liệu lạ
```

Lớp này làm bốn việc:

1. **Đổi tên và kiểu.** `KH_LOAI_2` thành `customer.type = 'wholesale'`, `31122026` thành ngày thật.
2. **Chặn dữ liệu lạ.** Gặp loại khách chưa biết thì báo lỗi ở đây, đừng cho đi sâu vào trong.
3. **Che cách kết nối.** Họ dùng SOAP hay đọc file lúc 2 giờ sáng thì bên trong không cần biết.
4. **Ghi lại bản gốc.** Khi hai bên cãi nhau số ai đúng, bạn có cái để đối chiếu.

Viết test cho lớp này bằng dữ liệu thật đã xóa thông tin cá nhân. Đây là nơi đáng test nhất, vì bạn không kiểm soát được đầu kia.

Không phải nối với ai cũng cần. Đối tác có API gọn và gần với cách mình nghĩ thì một hàm chuyển đổi nhỏ là đủ.

## Được và mất

| Được | Mất |
| --- | --- |
| Thay đối tác chỉ sửa một chỗ | Thêm code chuyển đổi phải nuôi |
| Code bên trong dễ đọc | Thêm vài mili giây |
| Dữ liệu bẩn bị chặn ở cửa | Hai bên cùng đổi thì phải khớp lại |

## Tự kiểm tra

Kế toán trả về một loại khách bạn chưa từng thấy. Lớp phiên dịch nên?
- [ ] Coi như khách lẻ
- [x] Báo lỗi rõ ràng và ghi lại bản gốc
- [ ] Chuyển nguyên mã đó vào trong
> Đoán là khách lẻ thì tính sai giá mà không ai biết. Chuyển nguyên vào trong thì mất luôn ý nghĩa của lớp này.

## Đọc thêm

- [Anti-corruption Layer](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer), Microsoft
