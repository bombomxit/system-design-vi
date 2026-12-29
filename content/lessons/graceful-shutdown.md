---
title: Mỗi lần deploy, vài khách thấy lỗi 502
track: ops
order: 2
pattern: Graceful shutdown và health check
level: Trung cấp
scenario: Deploy giữa giờ, chỉ vài giây. Lần nào cũng có mươi khách báo lỗi, và một đơn trừ tiền mà không lưu.
symptom: Cứ deploy là có lỗi thoáng qua
decision: Nhận tín hiệu tắt thì ngừng nhận khách mới, làm xong việc dở, rồi mới thoát.
---

## Chuyện gì xảy ra

Bản cũ bị tắt khi đang phục vụ dở. Bản mới thì nhận khách khi chưa nối xong database. Hai lỗi khác nhau, cùng hiện ra là 502.

## Cách làm

**Lúc lên:** có hai câu hỏi khác nhau, đừng dùng chung một địa chỉ.

| Câu hỏi | Trả lời sai thì |
| --- | --- |
| Còn sống không? (liveness) | Bị khởi động lại |
| Nhận khách được chưa? (readiness) | Tạm không gửi khách tới |

Đừng kiểm tra database trong câu "còn sống không". Database chậm một chút là mọi bản cùng bị khởi động lại, và sự cố nhỏ thành sự cố lớn.

**Lúc xuống:**

```flow
Nhận SIGTERM -> *Báo chưa sẵn sàng -> Chờ vài giây -> Làm nốt việc dở -> Đóng kết nối, thoát
```

"Chờ vài giây" là bước hay thiếu. Bộ cân bằng tải cần thời gian để biết bản này sắp nghỉ. Đóng cửa ngay thì vẫn có khách được gửi tới.

```
process.on('SIGTERM', async () => {
  ready = false
  await sleep(5000)
  await server.close()
  await db.end()
  process.exit(0)
})
```

Đoạn trên viết theo Fastify. `http` có sẵn của Node thì `server.close()` không trả về Promise, phải tự bọc lại thì `await` mới chờ.

Kubernetes cho 30 giây rồi tắt hẳn. Việc dài hơn thì chia nhỏ, hoặc trả lại hàng đợi để bản khác làm tiếp.

**Kiểm tra xem tín hiệu có tới nơi không.** Trong Dockerfile, `CMD npm start` chạy qua một lớp shell, và tín hiệu có thể dừng ở đó. Viết `CMD ["node", "server.js"]` thì ứng dụng nhận trực tiếp.

Muốn chắc thì vừa chạy tải nhẹ vừa deploy, rồi đếm lỗi. Phải là 0.

## Được và mất

| Được | Mất |
| --- | --- |
| Deploy giữa giờ được | Mỗi bản tắt chậm thêm vài giây |
| Không có đơn dở dang | Phải biết việc nào dừng giữa chừng được |

## Tự kiểm tra

Database chậm trong một phút. Bản ứng dụng nên trả lời sao?
- [ ] Báo đã chết để được khởi động lại
- [x] Vẫn báo còn sống, có thể báo tạm chưa sẵn sàng
- [ ] Tự thoát
> Khởi động lại không làm database nhanh hơn. Nó chỉ thêm một đợt kết nối mới dồn vào.

## Đọc thêm

- [Liveness, Readiness and Startup Probes](https://kubernetes.io/docs/concepts/workloads/pods/probes/), Kubernetes
- [Pod termination](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-termination), Kubernetes
