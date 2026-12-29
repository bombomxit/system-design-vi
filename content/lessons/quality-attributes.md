---
title: Sếp bảo "phải nhanh", nhanh là bao nhiêu?
track: architecture
order: 1
pattern: Đặc tính kiến trúc
level: Cơ bản
scenario: Cả đội làm ba tháng, tới ngày nghiệm thu mới biết mỗi người hiểu chữ "nhanh" một kiểu.
symptom: Yêu cầu toàn chữ chung chung như nhanh, ổn định, dễ mở rộng
decision: Chọn ba đặc tính quan trọng nhất, gắn cho mỗi cái một con số đo được.
---

## Chuyện gì xảy ra

Tài liệu ghi "hệ thống phải nhanh, ổn định, bảo mật và dễ mở rộng". Không ai cãi, và cũng không ai biết phải làm gì. Người làm API lo tối ưu truy vấn. Người dùng thì than báo cáo cuối tháng chạy 40 phút.

Tính năng nói hệ thống **làm gì**. Đặc tính kiến trúc nói nó phải làm **tốt tới mức nào**. Phần thứ hai mới quyết định hình dạng hệ thống.

## Cách làm

Hỏi người làm nghiệp vụ: chuyện gì xảy ra thì mất tiền hoặc mất khách? Rồi dịch câu trả lời thành số.

```flow
"Đừng để mất đơn" -> Độ bền dữ liệu -> *Mất tối đa 0 đơn đã báo thành công
"Tết đông lắm" -> Co giãn -> *Chịu 10 lần tải thường trong 2 giờ
"Trang phải nhanh" -> Độ trễ -> *95% lượt mở dưới 300 ms
```

Chỉ giữ ba cái đầu bảng. Đặc tính nào cũng có giá, và nhiều cặp kéo ngược nhau: thêm lớp mã hóa thì chậm hơn, thêm bản sao thì dữ liệu dễ lệch.

Đổi phần trăm ra thời gian cho dễ hình dung. Chạy được 99,9% của một tháng 30 ngày nghĩa là được phép chết 43 phút. Lên 99,99% thì còn hơn 4 phút, không kịp để một người thức dậy mở máy.

## Được và mất

| Được | Mất |
| --- | --- |
| Biết lúc nào là đủ tốt để dừng | Phải thống nhất số với người ngoài đội kỹ thuật |
| Có căn cứ khi chọn công nghệ | Số đầu tiên thường sai, phải chỉnh |
| Từ chối được yêu cầu vô lý | Các đặc tính khác chỉ ở mức chấp nhận được |

## Tự kiểm tra

Câu nào dùng được để chọn kiến trúc?
- [ ] Hệ thống phải có khả năng mở rộng cao
- [ ] Hệ thống dùng công nghệ mới nhất
- [x] Chịu 2.000 đơn mỗi phút, 95% đơn xong dưới 1 giây
> Câu này đo được, nên biết khi nào đạt và khi nào chưa. Hai câu kia thiết kế nào cũng tự nhận là đúng.

## Đọc thêm

- [Fundamentals of Software Architecture](https://fundamentalsofsoftwarearchitecture.com/), Mark Richards và Neal Ford
- [Service Level Objectives](https://sre.google/sre-book/service-level-objectives/), Google SRE
