---
title: Service đổi địa chỉ mỗi lần khởi động
track: microservices
order: 12
pattern: Service discovery
level: Trung cấp
scenario: Địa chỉ của service thanh toán ghi cứng trong file cấu hình. Máy đó chết, bản mới lên với địa chỉ khác, không ai gọi được.
symptom: Gọi vào địa chỉ của máy đã chết
decision: Gọi bằng tên. Để hạ tầng biết tên đó đang ứng với những máy nào còn sống.
---

## Chuyện gì xảy ra

Container sinh ra và mất đi liên tục. Lúc đông thì có tám bản, đêm còn hai. Danh sách địa chỉ viết tay thì chỉ đúng vào ngày viết.

## Cách làm

Có hai phần việc: **ghi danh** (máy nào đang sống) và **tra cứu** (gọi tên thì ra máy nào).

```flow
Thanh toán lên máy mới ~> *Sổ đăng ký | Tự ghi danh, báo còn sống mỗi vài giây
Đơn hàng -> http://payments -> *Sổ đăng ký -> Máy đang sống
```

Dùng Kubernetes thì có sẵn. Tạo một `Service` tên `payments` là các pod khác gọi được `http://payments`. Kubernetes chỉ gửi yêu cầu tới pod đã báo sẵn sàng, nên hãy khai báo đúng [readiness](graceful-shutdown.md).

Không dùng Kubernetes thì Docker Compose cũng cho gọi nhau bằng tên service. Nhiều máy chủ thì có Consul.

**Hai cái bẫy:**

- **Nhớ địa chỉ quá lâu.** Vài thư viện tra tên một lần rồi giữ mãi. Máy kia đổi địa chỉ thì vẫn gọi vào chỗ cũ. Kiểm tra thời gian nhớ DNS của thư viện HTTP bạn dùng.
- **Kết nối giữ lâu không chia đều.** gRPC mở một kết nối rồi dùng mãi, nên thêm bản mới mà tải vẫn dồn vào bản cũ. Cần chia tải ở mức từng yêu cầu.

## Được và mất

| Được | Mất |
| --- | --- |
| Thêm bớt máy không sửa cấu hình | Sổ đăng ký chết thì mọi thứ lạc nhau |
| Máy ốm tự bị loại | Lỗi DNS rất khó đoán nếu không quen |

## Tự kiểm tra

Tăng từ hai lên sáu bản mà tải vẫn dồn vào hai bản cũ. Nghi gì trước?
- [ ] Bốn bản mới thiếu RAM
- [x] Bên gọi đang giữ kết nối cũ
- [ ] Phải khởi động lại database
> Kết nối dài không tự chuyển sang máy mới. Hãy chia tải theo từng yêu cầu, hoặc đóng kết nối định kỳ.

## Đọc thêm

- [Kubernetes: Service](https://kubernetes.io/docs/concepts/services-networking/service/)
