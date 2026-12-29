---
title: Bốn máy cùng sinh ra đơn số 10001
track: design
order: 4
pattern: Sinh ID phân tán
level: Trung cấp
scenario: Tách database làm bốn, mỗi cái tự đếm từ 1. Gộp báo cáo lại thì có bốn đơn cùng một số.
symptom: Nhiều máy cùng tạo bản ghi, mã bị trùng
decision: Dùng UUIDv7 nếu không vướng gì. Cần mã 64 bit thì chia bit kiểu Snowflake.
---

## Chuyện gì xảy ra

Số tự tăng chỉ đúng khi có một nơi đếm. Có nhiều nơi thì phải hỏi chung một chỗ, và chỗ đó thành điểm nghẽn.

## Cách làm

Cho mỗi máy tự sinh mã mà vẫn không đụng nhau.

```flow
Thời gian tới mili giây -> *Số máy -> Số thứ tự trong mili giây đó
```

Snowflake xếp ba phần đó vào 64 bit:

| Phần | Số bit | Đủ cho |
| --- | --- | --- |
| Thời gian | 41 | Khoảng 69 năm |
| Số máy | 10 | 1.024 máy |
| Số thứ tự | 12 | 4.096 mã mỗi mili giây, mỗi máy |

Thời gian đứng đầu nên mã sinh sau lớn hơn mã sinh trước, gần như theo thứ tự.

UUIDv7 cũng đặt thời gian ở đầu, phần còn lại là số ngẫu nhiên, nên không cần cấp số máy. Nó dài 128 bit. Tránh UUIDv4 làm khóa chính của bảng ghi nhiều: nó ngẫu nhiên hoàn toàn, mỗi lần ghi rơi vào một chỗ khác trong index.

**Ba cái bẫy:**

- **Đồng hồ chạy lùi.** Máy chỉnh giờ lùi lại 5 ms thì có thể sinh trùng. Bộ sinh phải chờ cho qua mốc cũ.
- **Hai máy cùng số.** Cấp số máy tự động, đừng gõ tay.
- **JavaScript làm tròn số lớn.** `Number` chỉ đúng tới 2^53. Mã 64 bit phải trả về dạng chuỗi.

Mã có thời gian ở đầu thì người ngoài đoán được lúc tạo và ước lượng được bạn có bao nhiêu đơn. Đừng dùng nó làm link bí mật.

## Được và mất

| Được | Mất |
| --- | --- |
| Không cần hỏi nơi nào để có mã | Mã dài, khó đọc qua điện thoại |
| Tạo được mã trước khi ghi | Phụ thuộc đồng hồ của máy |

## Tự kiểm tra

API trả mã 64 bit dạng số, app web hiện sai hai chữ số cuối. Vì sao?
- [ ] Database lưu sai
- [x] JavaScript không giữ chính xác số lớn hơn 2^53
- [ ] Hai máy sinh trùng mã
> Số bị làm tròn ngay lúc đọc JSON. Trả về dạng chuỗi là hết.

## Đọc thêm

- [RFC 9562: UUID](https://datatracker.ietf.org/doc/html/rfc9562)
- [Snowflake](https://github.com/twitter-archive/snowflake/tree/snowflake-2010), bản gốc của Twitter
