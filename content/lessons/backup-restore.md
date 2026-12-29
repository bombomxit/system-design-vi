---
title: Có backup mỗi đêm, không khôi phục được
track: reliability
order: 9
pattern: Sao lưu và khôi phục
level: Trung cấp
scenario: Ai đó chạy DELETE quên WHERE. Mở bản backup ra thì file 0 byte, đã như vậy bốn tháng nay.
symptom: Chưa ai từng thử khôi phục từ backup
decision: Backup chỉ tính là có khi đã khôi phục thử thành công, theo lịch, có đo thời gian.
---

## Chuyện gì xảy ra

Lệnh backup vẫn chạy đều và vẫn báo xong. Ổ đích đã đầy từ tháng tám. Không ai biết vì không ai mở ra.

## Cách làm

Bắt đầu bằng hai câu hỏi cho người làm nghiệp vụ:

- **Mất tối đa bao nhiêu dữ liệu?** Backup mỗi đêm thì có thể mất tới 24 giờ đơn hàng.
- **Ngừng tối đa bao lâu?** Khôi phục 500 GB với tốc độ 100 MB mỗi giây là gần 1 giờ 25 phút, chưa tính dựng máy và dựng index.

```flow
Database ~> Bản đầy đủ mỗi đêm ~> *Kho ở nơi khác
Database ~> Nhật ký thay đổi, liên tục ~> *Kho ở nơi khác | Quay về đúng 14:02, trước câu DELETE
Kho ở nơi khác -> *Tự khôi phục mỗi tuần -> Đếm dòng, báo kết quả
```

**Bản sao đọc không phải backup.** Câu `DELETE` chạy ở máy chính thì một giây sau máy phụ cũng mất.

**Ít nhất ba điều:**

1. Có một bản ở nơi khác, dùng tài khoản khác. Kẻ xấu chiếm được máy chủ thì không xóa được backup.
2. Máy tự khôi phục mỗi tuần vào một database tạm, đếm số dòng vài bảng chính, rồi gửi kết quả. Không nhận được tin cũng là báo động.
3. Người trực làm được theo tài liệu mà không cần hỏi ai.

Nhớ cả những thứ ngoài database: file khách tải lên, cấu hình, khóa mã hóa. Backup có mã hóa mà mất khóa thì cũng như không có.

## Được và mất

| Được | Mất |
| --- | --- |
| Biết chính xác mất bao lâu để sống lại | Tốn kho lưu và một máy chạy thử |
| Lỗi backup lộ ra trong một tuần | Phải giữ dữ liệu khách an toàn ở thêm một nơi |

## Tự kiểm tra

Đã có một bản sao đọc chạy theo thời gian thực. Còn cần backup không?
- [x] Có, vì lệnh xóa nhầm cũng được sao chép sang
- [ ] Không, bản sao đã đủ
- [ ] Chỉ cần khi có trên 100 GB
> Bản sao cứu khi máy hỏng. Backup cứu khi người hoặc code làm sai.

## Đọc thêm

- [Continuous Archiving and PITR](https://www.postgresql.org/docs/current/continuous-archiving.html), PostgreSQL
- [Postmortem of database outage of January 31](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/), GitLab
