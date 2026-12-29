---
title: Đổi tên một trường, ba service chết lặng
track: microservices
order: 6
pattern: Hợp đồng sự kiện
level: Trung cấp
scenario: Trường `total` trong sự kiện đổi thành `amount`. Ba bên nghe không báo lỗi, chỉ ghi số 0 suốt hai ngày.
symptom: Đổi nội dung sự kiện mà không biết ai bị ảnh hưởng
decision: Chỉ thêm trường, không đổi nghĩa và không xóa. Muốn phá thì phát song song hai phiên bản.
---

## Chuyện gì xảy ra

Đổi API thì bên gọi lỗi ngay, có log. Đổi sự kiện thì không ai kêu. Bên nghe đọc không thấy trường, lấy giá trị mặc định, và đi tiếp. Hỏng lặng lẽ là kiểu hỏng tốn tiền nhất.

## Cách làm

Coi sự kiện như API công khai. Khuôn của nó nằm trong repo, đổi khuôn thì CI so với bản cũ.

```flow
Đổi khuôn sự kiện -> *CI so với bản đang dùng -> Tương thích -> Cho gộp
```

| Thay đổi | An toàn không? |
| --- | --- |
| Thêm trường không bắt buộc | Có |
| Thêm giá trị mới vào danh sách trạng thái | Chỉ khi bên nghe đã biết bỏ qua giá trị lạ |
| Đổi tên hoặc xóa trường | Không |
| Giữ tên, đổi nghĩa (nghìn đồng thành đồng) | Không, và máy không phát hiện được |

Phải phá thì làm như [đổi tên cột](zero-downtime-migration.md): phát cả `total` lẫn `amount`, chờ mọi bên nghe chuyển xong, rồi mới bỏ `total`.

**Nên nhét bao nhiêu vào sự kiện?** Chỉ gửi mã đơn thì bên nghe phải gọi lại hỏi, và lúc đó đơn có thể đã đổi. Gửi đủ những gì xảy ra ở thời điểm đó thì bên nghe tự chạy được, nhưng dữ liệu riêng tư cũng đi xa hơn. Cách cân bằng: gửi những gì đa số bên nghe cần, không gửi số điện thoại hay địa chỉ nếu chưa ai cần.

## Được và mất

| Được | Mất |
| --- | --- |
| Bên phát và bên nghe deploy lệch ngày được | Trường cũ phải nuôi thêm một thời gian |
| Lỗi bị chặn ở CI | Phải biết danh sách bên nghe |

## Tự kiểm tra

Giá đang tính bằng nghìn đồng, muốn đổi sang đồng. Làm sao?
- [ ] Đổi luôn, báo trong nhóm chat
- [x] Thêm trường mới `amount_vnd`, giữ trường cũ tới khi không ai đọc
- [ ] Giữ tên cũ, tăng số phiên bản trong ghi chú
> Giữ tên mà đổi nghĩa thì mọi con số lệch 1.000 lần và không có lỗi nào hiện ra.

## Đọc thêm

- [Schema Evolution and Compatibility](https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html), Confluent
