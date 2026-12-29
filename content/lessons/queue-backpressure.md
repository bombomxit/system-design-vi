---
title: Hàng đợi dài thêm từng phút, không ngắn lại
track: scale
order: 4
pattern: Backpressure
level: Trung cấp
scenario: Mỗi phút vào 1.200 việc, worker làm được 1.000. Sau một giờ, khách chờ email xác nhận 12 phút.
symptom: Hàng đợi dồn mãi, việc cũ quá hạn mới tới lượt
decision: Đo tuổi của việc cũ nhất, thêm worker khi còn kịp, và biết trước sẽ bỏ việc nào.
---

## Chuyện gì xảy ra

Mỗi phút dư 200 việc. Một giờ là 12.000. Việc mới vào phải chờ 12.000 việc đứng trước, với tốc độ 1.000 mỗi phút là 12 phút.

Hàng đợi giúp vượt qua lúc đông **ngắn**. Nếu vào nhanh hơn ra mãi mãi thì hàng dài tới đâu cũng đầy.

## Cách làm

```flow
Việc vào -> *Hàng đợi có giới hạn -> Worker -> Đối tác
Hàng đợi quá dài ~> *Chậm lại, thêm worker, hoặc bỏ bớt
```

**Đo đúng thứ.** Số việc trong hàng không nói lên nhiều. Tuổi của việc cũ nhất mới là thời gian khách phải chờ. Báo động theo số đó.

**Tính trước lúc hết đông.** Buổi chiều vào còn 600 mỗi phút, làm được 1.000, dư sức 400. Vậy 12.000 việc cần thêm 30 phút mới hết. Con số này cho biết có cần gọi thêm người hay chỉ cần chờ.

**Khi quá tải, có bốn cách:**

1. Thêm worker. Chỉ có tác dụng nếu nghẽn nằm ở worker, không phải ở database hay đối tác.
2. Báo bên gửi chậm lại, bằng mã 429 hoặc bằng cách từ chối nhận thêm.
3. Tách hàng ưu tiên. Mã đăng nhập không đứng chung hàng với thư quảng cáo.
4. Bỏ việc hết giá trị. Thông báo "tài xế sắp tới" trễ 20 phút thì đừng gửi nữa.

Đặt giới hạn cho hàng đợi. Không có giới hạn thì nó sẽ dài tới lúc hết bộ nhớ, và khi đó mất tất cả thay vì mất một ít.

## Được và mất

| Được | Mất |
| --- | --- |
| Lúc đông không sập | Khách phải chờ, và phải nói cho họ biết |
| Quá tải thì mất phần ít giá trị trước | Phải quyết định trước việc nào bỏ được |

## Tự kiểm tra

Tăng worker từ 10 lên 40 mà tốc độ không đổi. Nghi gì?
- [ ] Cần 80 worker
- [x] Nghẽn ở chỗ khác, như database hoặc đối tác
- [ ] Hàng đợi bị hỏng
> 40 người cùng xếp hàng trước một cửa thì cửa đó vẫn phục vụ từng ấy. Tìm cái cửa trước.

## Đọc thêm

- [Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/), AWS
