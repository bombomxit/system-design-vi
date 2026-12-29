---
title: Test xanh hết, ghép lại thì vỡ
track: ops
order: 6
pattern: Kiểm thử hợp đồng
level: Trung cấp
scenario: Service đơn hàng giả lập service kho trả về `quantity`. Kho đã đổi thành `available` từ tuần trước. Hai bên cùng xanh.
symptom: Từng service test xanh, chạy chung thì lỗi
decision: Bên gọi viết ra mình cần gì, bên được gọi chạy bản đó trong CI của chính họ.
---

## Chuyện gì xảy ra

Bản giả lập là điều bạn **tin** về service kia. Không có gì nhắc bạn khi niềm tin đó hết đúng.

Cách chữa dễ nghĩ tới nhất là bật hết các service lên rồi test từ đầu tới cuối. Nó chạy 40 phút, thỉnh thoảng đỏ không rõ lý do, và sau một tháng mọi người quen tay bấm chạy lại.

## Cách làm

```flow
Đơn hàng: "tôi cần trường available, kiểu số" -> *Hợp đồng -> CI của Kho chạy hợp đồng đó
Kho đổi tên trường -> *CI của Kho đỏ ngay | Trước khi gộp, không phải sau khi deploy
```

Hợp đồng chỉ ghi những gì bên gọi **thật sự dùng**. Kho có thể trả 30 trường, đơn hàng dùng hai thì chỉ ghi hai. Nhờ vậy Kho đổi 28 trường kia thoải mái.

Công cụ hay dùng là Pact. Hai bên chung một repo và dùng TypeScript thì dùng chung một kiểu dữ liệu sinh từ OpenAPI cũng bắt được phần lớn lỗi này.

**Chia công cho từng loại test:**

| Loại | Bắt được gì | Nên có |
| --- | --- | --- |
| Test hàm | Luật tính toán sai | Nhiều, chạy trong vài giây |
| Test với database thật | Câu truy vấn, ràng buộc | Vừa phải |
| Test hợp đồng | Hai service hiểu lệch nhau | Mỗi cặp gọi nhau một bộ |
| Test cả luồng | Các mảnh không ghép được | Vài luồng ra tiền: đăng nhập, đặt hàng, thanh toán |

Test lúc đỏ lúc xanh thì sửa hoặc xóa trong tuần đó. Để lại thì mọi người thôi tin vào cả bộ.

## Được và mất

| Được | Mất |
| --- | --- |
| Biết đổi gì thì hỏng ai | Hai nhóm phải thống nhất cách làm |
| Không cần bật đủ tám service | Không kiểm tra được luật nghiệp vụ bên trong |

## Tự kiểm tra

Hợp đồng nên ghi những trường nào?
- [ ] Tất cả các trường API trả về
- [x] Những trường bên gọi đang dùng
- [ ] Các trường bắt buộc
> Ghi hết thì bên kia thêm bớt gì cũng đỏ, và rồi mọi người sẽ tắt nó đi.

## Đọc thêm

- [Pact](https://docs.pact.io/), kiểm thử hợp đồng
- [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html), Ham Vocke
