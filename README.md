# System Design tiếng Việt

Học system design từ những sự cố hay gặp: Redis chết giờ cao điểm, khách bị trừ tiền hai lần, đổi tên một cột làm sập trang. Mỗi bài đọc khoảng hai phút, có sơ đồ, bảng được và mất, câu hỏi tự kiểm tra.

**[Mở trang học](https://bombomxit.github.io/system-design-vi/)**

[![Bấm tắt Redis, sơ đồ cho thấy API, Postgres và khách bị ảnh hưởng](docs/man-hinh.png)](https://bombomxit.github.io/system-design-vi/)

*A free Vietnamese system design course. Every lesson starts from an incident. Click a component on the home page to switch it off and see what breaks.*

## Có gì trong này

- **Sơ đồ bấm được:** tắt một khối, xem khách gặp chuyện gì và đọc cách chữa.
- **Tra theo triệu chứng:** tìm dòng giống chuyện bạn đang gặp, ra pattern nên xem.
- **Kho link:** nguồn gốc đáng đọc, đã lọc trùng.
- **Không cần tài khoản:** tiến độ lưu trên trình duyệt của bạn.

## Các bài học

<!-- bai-hoc -->
**Tư duy nền tảng**

- [Rút gọn link: tính trước, vẽ sau](content/lessons/url-shortener.md) (Ước lượng tải)
- [Đừng tách microservices chỉ vì code rối](content/lessons/monolith-or-microservices.md) (Modular monolith)
- [Cắt service ở đâu cho khỏi dính nhau](content/lessons/service-boundaries.md) (Bounded context)
- [Thay hệ thống cũ mà không phải tắt máy](content/lessons/strangler-fig.md) (Strangler fig)
- [Sáu tháng sau, ai nhớ vì sao chọn Kafka?](content/lessons/decision-record.md) (ADR)

**Chịu tải**

- [Tải video 800 MB mà không treo trình duyệt](content/lessons/video-pipeline.md) (Pipes and filters)
- [Redis chết lúc 9 giờ sáng, database chết theo](content/lessons/cache-aside.md) (Cache-aside)
- [Chia mười máy mà một máy vẫn cháy](content/lessons/hot-partition.md) (Sharding)
- [App điện thoại gọi 12 API để mở một màn hình](content/lessons/api-gateway-bff.md) (Gateway và BFF)

**Dữ liệu**

- [Đã trả tiền vé, khách sạn báo hết phòng](content/lessons/booking-saga.md) (Saga)
- [Đơn đã lưu, email không bao giờ tới](content/lessons/outbox.md) (Transactional outbox)
- [Vừa đổi tên xong, tải lại thấy tên cũ](content/lessons/replication-lag.md) (Đọc lại thứ mình vừa ghi)
- [Hai người cùng đặt được một phòng họp](content/lessons/write-skew.md) (Ràng buộc trong database)
- [Đã có index mà truy vấn vẫn mất 4 giây](content/lessons/postgres-index.md) (Index nhiều cột)

**Chống sập**

- [Bấm trả tiền, màn hình quay mãi. Tiền đi chưa?](content/lessons/payments-retry.md) (Idempotency key)
- [Đối tác chậm 20 giây, cả trang của mình sập](content/lessons/circuit-breaker.md) (Circuit breaker)
- [Khách kêu chậm, biểu đồ vẫn xanh](content/lessons/observability.md) (Bốn tín hiệu vàng)

**Vận hành**

- [Image 1,4 GB cho một trang web tĩnh](content/lessons/docker-image.md) (Multi-stage build)
- [Đổi tên một cột, trang chết 10 phút](content/lessons/zero-downtime-migration.md) (Mở rộng rồi thu hẹp)
- [Đổi số trên URL là xem được đơn của người khác](content/lessons/jwt-and-ownership.md) (Kiểm tra quyền trên dữ liệu)
- [Cho AI tự sửa code mà không mất ngủ](content/lessons/ai-agent-guardrails.md) (Rào chắn cho AI agent)
<!-- /bai-hoc -->

## Thêm link

Dán bao nhiêu link cũng được. Lệnh này bỏ link trùng, tự lấy tiêu đề, bỏ qua link chết và link cần đăng nhập.

```bash
bun run add https://example.com/bai-viet https://example.com/bai-khac --track data
bun run add danh-sach.txt
```

## Thêm bài

```bash
bun run new "Hàng đợi bị dồn" --track scale
```

Lệnh tạo sẵn một file Markdown đúng mẫu trong `content/lessons/`. Viết xong thì xóa dòng `draft: true`. Mẫu và cách vẽ sơ đồ nằm trong [CONTRIBUTING.md](CONTRIBUTING.md).

## Chạy trên máy

Cần [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

Trước khi gửi pull request, chạy `bun run check && bun test && bun run build`.

## Về nội dung

Mình chọn chủ đề và cách trình bày, AI giúp viết phần lớn bài và code. Nội dung được viết mới, không chép từ sách. Nguồn để đọc sâu hơn có ở cuối mỗi bài. Thấy chỗ sai thì [mở issue](https://github.com/bombomxit/system-design-vi/issues) giúp mình nhé.

Giấy phép [MIT](LICENSE).
