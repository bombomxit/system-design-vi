---
title: Thêm máy chủ thứ hai, khách bị đăng xuất liên tục
track: scale
order: 1
pattern: Máy chủ không giữ trạng thái
level: Cơ bản
scenario: Một máy thì chạy tốt. Thêm máy thứ hai, khách bấm trang này thì còn đăng nhập, bấm trang kia thì mất.
symptom: Chạy hai máy trở lên là lỗi lúc có lúc không
decision: Máy nào cũng phục vụ được khách nào. Thứ gì cần nhớ thì để ra ngoài.
---

## Chuyện gì xảy ra

Phiên đăng nhập nằm trong bộ nhớ của máy 1. Yêu cầu tiếp theo rơi vào máy 2, và máy 2 không biết khách là ai.

## Cách làm

```flow
Khách -> Cân bằng tải -> Máy 1 hoặc máy 2 -> *Redis: phiên đăng nhập
Máy 1 hoặc máy 2 -> *Kho file: ảnh, tài liệu
```

Trước khi thêm máy thứ hai, dò hết những thứ đang nằm tạm trên máy thứ nhất:

| Đang nằm trên máy | Chuyển đi đâu |
| --- | --- |
| Phiên đăng nhập | Redis, hoặc cookie có chữ ký |
| File khách tải lên | Kho file như S3 hoặc MinIO |
| Bộ đếm, khóa trong bộ nhớ | Redis hoặc database |
| Việc chạy lúc 2 giờ sáng | Một bộ hẹn giờ chung, nếu không hai máy cùng gửi báo cáo |
| Kết nối WebSocket | Vẫn ở máy, nhưng phát tin qua kênh chung |

Việc hẹn giờ là cái hay quên nhất. Lỗi chỉ lộ ra khi khách hỏi vì sao nhận hai email giống nhau.

Cân bằng tải có chế độ ghim khách vào một máy. Nó chữa được triệu chứng trong một buổi chiều, nhưng máy đó chết thì khách vẫn mất phiên, và tải chia không đều. Chỉ nên dùng tạm.

Phép thử: tắt ngẫu nhiên một máy lúc đang có người dùng. Không ai nhận ra là đạt.

## Được và mất

| Được | Mất |
| --- | --- |
| Thêm bớt máy lúc nào cũng được | Mỗi yêu cầu thêm một lần hỏi Redis |
| Một máy chết không mất gì | Redis trở thành thứ phải trông kỹ |

## Tự kiểm tra

Thêm máy thứ hai xong, khách nhận hai email báo cáo mỗi sáng. Vì sao?
- [ ] Hàng đợi email bị lỗi
- [x] Cả hai máy cùng chạy việc hẹn giờ
- [ ] Khách bấm hai lần
> Mỗi máy tưởng mình là duy nhất. Cho một bộ hẹn giờ chung giao việc, hoặc lấy khóa trước khi chạy.

## Đọc thêm

- [The Twelve-Factor App: Processes](https://12factor.net/processes)
