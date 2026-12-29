---
title: Đã bật tự thêm máy, vẫn sập lúc 9 giờ
track: scale
order: 5
pattern: Autoscaling
level: Trung cấp
scenario: Tải tăng trong 30 giây. Máy mới cần ba phút mới sẵn sàng. Khi chúng lên thì khách đã đi hết.
symptom: Có autoscaling mà giờ cao điểm vẫn chết
decision: Tự thêm máy cho tải tăng dần. Tải đột ngột thì thêm sẵn trước giờ.
---

## Chuyện gì xảy ra

Từ lúc đông tới lúc có thêm sức là một chuỗi chờ: đo trung bình, quyết định, cấp máy, tải image, khởi động, làm ấm cache. Cộng lại dễ tới vài phút.

## Cách làm

```flow
Tải tăng -> Đo, quyết định -> Tải image -> Khởi động -> *Sẵn sàng | Rút ngắn từng chặng
```

- **Biết trước giờ đông thì hẹn giờ.** 8 giờ 45 thêm máy, 11 giờ bớt. Rẻ và chắc hơn mọi thuật toán.
- **Chừa sẵn chỗ thở.** Thêm máy khi CPU tới 60%, đừng chờ 90%.
- **Khởi động nhanh.** Image nhỏ, và không chạy migration lúc khởi động.
- **Đo đúng thứ đang nghẽn.** Worker chờ mạng thì CPU chỉ 10% dù hàng đợi đã dài. Lấy độ dài hàng đợi làm thước đo.
- **Bớt máy từ từ.** Bớt vội thì năm phút sau lại phải thêm.

**Chỗ hay chết nhất nằm phía sau.** Mỗi bản mở 20 kết nối database. Từ 5 lên 20 bản là từ 100 lên 400 kết nối, trong khi Postgres mặc định chỉ cho 100. Thêm máy lúc đó làm sập nhanh hơn. Đặt số bản tối đa theo sức của database, và dùng [bộ gom kết nối](connection-pool.md).

Cũng đặt trần để không nhận hóa đơn bất ngờ khi bị bot quét.

## Được và mất

| Được | Mất |
| --- | --- |
| Đêm vắng trả ít tiền | Luôn có vài phút trễ |
| Không cần người ngồi canh | Dễ đẩy nghẽn xuống database |

## Tự kiểm tra

Worker xử lý hàng đợi chủ yếu ngồi chờ API đối tác. Thêm bản theo chỉ số nào?
- [ ] CPU
- [x] Số việc đang chờ trong hàng đợi
- [ ] RAM
> Ngồi chờ mạng gần như không tốn CPU, nên chỉ số đó không bao giờ chạm ngưỡng.

## Đọc thêm

- [Horizontal Pod Autoscaling](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/), Kubernetes
- [KEDA](https://keda.sh/), thêm bớt bản theo hàng đợi
