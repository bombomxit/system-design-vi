---
title: Tính sai doanh thu suốt ba tuần, giờ tính lại sao?
track: data
order: 15
pattern: Batch và stream
level: Nâng cao
scenario: Bộ tính doanh thu quên trừ đơn hoàn. Sửa code thì dễ, còn ba tuần số cũ thì không biết lấy lại từ đâu.
symptom: Sửa xong lỗi mà số liệu cũ vẫn sai
decision: Giữ dữ liệu gốc đủ lâu, tính lại ra bảng mới, so sánh rồi mới đổi sang.
---

## Chuyện gì xảy ra

Bộ xử lý đọc sự kiện, cộng vào tổng rồi vứt sự kiện đi. Khi phép cộng sai, bạn chỉ còn cái tổng sai.

## Cách làm

Tách hai thứ: **dữ liệu gốc** không bao giờ sửa, và **kết quả** lúc nào cũng tính lại được.

```flow
Sự kiện gốc -> Bộ tính cũ -> Bảng doanh thu v1 | Vẫn phục vụ khách
Sự kiện gốc -> *Bộ tính mới, chạy lại từ đầu -> *Bảng doanh thu v2 | So hai bảng, đúng thì đổi
```

1. Chạy bộ tính mới từ đầu, ghi vào bảng khác.
2. So v1 với v2. Chỗ lệch phải giải thích được bằng đúng lỗi vừa sửa.
3. Cho màn hình đọc v2. Giữ v1 thêm một tuần để lùi.

**Coi chừng tác dụng phụ.** Chạy lại ba tuần sự kiện mà bộ xử lý có gửi email thì khách nhận ba tuần email. Phần gửi ra ngoài phải nằm ở bộ xử lý riêng.

**Batch hay stream?** Batch chạy theo mẻ, dễ viết và dễ chạy lại. Stream cho số gần như tức thì, nhưng phải trả lời câu khó: sự kiện của hôm qua mà hôm nay mới tới thì tính vào ngày nào? Tính theo lúc nó **xảy ra**, và cho phép sửa số của ngày hôm qua.

Báo cáo xem mỗi sáng thì batch là đủ. Chỉ dùng stream khi có người thật sự hành động dựa trên số của phút vừa rồi.

**Giữ dữ liệu gốc bao lâu?** Đủ dài hơn thời gian bạn có thể phát hiện ra lỗi. Kafka mặc định giữ bảy ngày, vậy ba tuần là đã mất. Chép sự kiện sang kho file rẻ tiền để giữ lâu.

## Được và mất

| Được | Mất |
| --- | --- |
| Sửa lỗi được cả quá khứ | Tốn chỗ giữ dữ liệu gốc |
| Thử công thức mới mà không ảnh hưởng ai | Tạm thời chạy hai bộ tính |

## Tự kiểm tra

Trước khi chạy lại sự kiện của ba tuần, phải kiểm tra gì?
- [ ] Máy có đủ RAM không
- [ ] Có ai đang xem báo cáo không
- [x] Bộ xử lý có gửi email, trừ tiền hay gọi ra ngoài không
> Tính chậm thì chờ được. Trừ tiền khách lần nữa thì không rút lại được.

## Đọc thêm

- [The Log](https://www.linkedin.com/blog/engineering/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying), Jay Kreps
