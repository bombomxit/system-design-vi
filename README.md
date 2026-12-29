# System Design tiếng Việt

Học system design, kiến trúc phần mềm và microservices từ những sự cố hay gặp: Redis chết giờ cao điểm, khách bị trừ tiền hai lần, đổi tên một cột làm sập trang. Mỗi bài đọc khoảng hai phút, có sơ đồ, bảng được và mất, câu hỏi tự kiểm tra.

**[Mở trang học](https://bombomxit.github.io/system-design-vi/)**

[![Bấm tắt Redis, sơ đồ cho thấy API, Postgres và khách bị ảnh hưởng](docs/man-hinh.png)](https://bombomxit.github.io/system-design-vi/)

*A free Vietnamese system design course. Every lesson starts from an incident. Click a component on the home page to switch it off and see what breaks.*

## Có gì trong này

- **Sơ đồ bấm được:** tắt một khối, xem khách gặp chuyện gì và đọc cách chữa.
- **Học theo sách:** đang đọc cuốn nào thì chọn cuốn đó, mỗi chủ đề có bài ngắn đi kèm.
- **Tra theo triệu chứng:** tìm dòng giống chuyện bạn đang gặp, ra pattern nên xem.
- **Kho link:** nguồn gốc đáng đọc, đã lọc trùng.
- **Không cần tài khoản:** tiến độ lưu trên trình duyệt của bạn.

## Các bài học

<!-- bai-hoc -->
**Kiến trúc phần mềm**

- [Sếp bảo "phải nhanh", nhanh là bao nhiêu?](content/lessons/quality-attributes.md) (Đặc tính kiến trúc)
- [Đừng tách microservices chỉ vì code rối](content/lessons/monolith-or-microservices.md) (Modular monolith)
- [Thêm một ô nhập liệu, sửa bốn tầng](content/lessons/layered-architecture.md) (Kiến trúc phân lớp)
- [Sửa một dòng, vỡ năm chỗ](content/lessons/coupling.md) (Coupling và cohesion)
- [Mỗi khách một kiểu, code toàn if](content/lessons/plugin-architecture.md) (Microkernel)
- [Muốn tách ra, mà đội chỉ có sáu người](content/lessons/service-based.md) (Service-based)
- [Mở bán vé lúc 10 giờ, database chết lúc 10 giờ 01](content/lessons/space-based.md) (Space-based)
- [Cả đội cãi nhau nên dùng kiến trúc nào](content/lessons/choose-style.md) (Chọn kiểu kiến trúc)
- [Sáu tháng sau, ai nhớ vì sao chọn Kafka?](content/lessons/decision-record.md) (ADR)
- [Luật có trong wiki, code thì vẫn sai](content/lessons/fitness-function.md) (Fitness function)
- [Ai cũng thấy chỗ sẽ sập, không ai nói ra](content/lessons/risk-storming.md) (Risk storming)
- [Sơ đồ ai cũng gật, mỗi người hiểu một kiểu](content/lessons/architecture-diagram.md) (C4 model)
- [Ba nhóm làm ra đúng ba service](content/lessons/conway-law.md) (Định luật Conway)

**Microservices**

- [Cắt service ở đâu cho khỏi dính nhau](content/lessons/service-boundaries.md) (Bounded context)
- [Thay hệ thống cũ mà không phải tắt máy](content/lessons/strangler-fig.md) (Strangler fig)
- [Tách tám service, vẫn phải deploy cùng lúc](content/lessons/distributed-monolith.md) (Monolith phân tán)
- [Đặt một đơn, chờ năm service trả lời](content/lessons/sync-or-async.md) (Đồng bộ hay bất đồng bộ)
- [Đổi tên một cột, đội khác gọi điện](content/lessons/shared-database.md) (Mỗi service một database)
- [Đổi tên một trường, ba service chết lặng](content/lessons/event-contract.md) (Hợp đồng sự kiện)
- [Đơn kẹt ở đâu, không ai trả lời được](content/lessons/orchestration-choreography.md) (Điều phối hay tự phối hợp)
- [App điện thoại gọi 12 API để mở một màn hình](content/lessons/api-gateway-bff.md) (Gateway và BFF)
- [Một trang sản phẩm gọi bảy service](content/lessons/api-composition.md) (Gộp API)
- [Hệ thống cũ gọi khách hàng là "KH_LOAI_2"](content/lessons/anti-corruption-layer.md) (Anti-corruption layer)
- [App cũ trên máy khách không chịu cập nhật](content/lessons/api-versioning.md) (Phiên bản API)
- [Service đổi địa chỉ mỗi lần khởi động](content/lessons/service-discovery.md) (Service discovery)
- [Mỗi service tự viết cách thử lại một kiểu](content/lessons/service-mesh.md) (Sidecar và service mesh)
- [Năm nhóm sửa chung một trang web](content/lessons/micro-frontend.md) (Micro frontend)

**Bài toán hay gặp**

- [Phỏng vấn 45 phút, phút thứ hai đã vẽ Kafka](content/lessons/interview-frame.md) (Khung trả lời phỏng vấn)
- [Rút gọn link: tính trước, vẽ sau](content/lessons/url-shortener.md) (Ước lượng tải)
- [Một khách gọi API 5.000 lần mỗi phút](content/lessons/rate-limiter.md) (Rate limiter)
- [Bốn máy cùng sinh ra đơn số 10001](content/lessons/unique-id.md) (Sinh ID phân tán)
- [Người có hai triệu người theo dõi vừa đăng bài](content/lessons/news-feed.md) (Fan-out)
- [Tin nhắn tới lộn xộn, có tin mất hẳn](content/lessons/chat.md) (Chat thời gian thực)
- [Khách nhận năm thông báo giống hệt nhau lúc 3 giờ sáng](content/lessons/notification.md) (Hệ thống thông báo)
- [Gõ một chữ, database chạy một truy vấn](content/lessons/autocomplete.md) (Gợi ý tìm kiếm)
- [Con bot lấy tin làm sập trang người ta](content/lessons/web-crawler.md) (Web crawler)
- [Sửa một chữ, tải lại cả file 2 GB](content/lessons/file-sync.md) (Đồng bộ file)
- [Tải video 800 MB mà không treo trình duyệt](content/lessons/video-pipeline.md) (Pipes and filters)

**Chịu tải**

- [Thêm máy chủ thứ hai, khách bị đăng xuất liên tục](content/lessons/stateless-servers.md) (Máy chủ không giữ trạng thái)
- [Redis chết lúc 9 giờ sáng, database chết theo](content/lessons/cache-aside.md) (Cache-aside)
- [Deploy xong, khách vẫn thấy bản cũ](content/lessons/cdn-cache.md) (CDN và cache trình duyệt)
- [Hàng đợi dài thêm từng phút, không ngắn lại](content/lessons/queue-backpressure.md) (Backpressure)
- [Đã bật tự thêm máy, vẫn sập lúc 9 giờ](content/lessons/autoscaling.md) (Autoscaling)
- [Chia mười máy mà một máy vẫn cháy](content/lessons/hot-partition.md) (Sharding)
- [Thêm một máy cache, 80% dữ liệu phải nạp lại](content/lessons/consistent-hashing.md) (Consistent hashing)

**Dữ liệu**

- [Nhét hết vào một cột JSON, giờ không lọc nổi](content/lessons/data-model.md) (Bảng hay tài liệu)
- [Đã có index mà truy vấn vẫn mất 4 giây](content/lessons/postgres-index.md) (Index nhiều cột)
- [Database báo "too many clients"](content/lessons/connection-pool.md) (Bộ gom kết nối)
- [Vừa đổi tên xong, tải lại thấy tên cũ](content/lessons/replication-lag.md) (Đọc lại thứ mình vừa ghi)
- [Hai người cùng đặt được một phòng họp](content/lessons/write-skew.md) (Ràng buộc trong database)
- [Đơn đã lưu, email không bao giờ tới](content/lessons/outbox.md) (Transactional outbox)
- [Đã trả tiền vé, khách sạn báo hết phòng](content/lessons/booking-saga.md) (Saga)
- [Tin "đã hủy" tới trước tin "đã tạo"](content/lessons/message-ordering.md) (Thứ tự tin nhắn)
- [Mở báo cáo là trang bán hàng đứng](content/lessons/cqrs.md) (CQRS)
- [Số dư sai, không ai biết sai từ hôm nào](content/lessons/event-sourcing.md) (Event sourcing)
- [Hai database cùng nghĩ mình là máy chính](content/lessons/failover-split-brain.md) (Failover và fencing)
- [Ghi thành công rồi, đọc lại ra giá trị cũ](content/lessons/quorum.md) (Quorum)
- [Bản sửa mới hơn lại bị bản cũ đè](content/lessons/clock-skew.md) (Đồng hồ lệch)
- [Chọn database theo bài so sánh trên mạng](content/lessons/storage-engine.md) (B-tree, LSM và lưu theo cột)
- [Tính sai doanh thu suốt ba tuần, giờ tính lại sao?](content/lessons/replay-stream.md) (Batch và stream)

**Chống sập**

- [Bấm trả tiền, màn hình quay mãi. Tiền đi chưa?](content/lessons/payments-retry.md) (Idempotency key)
- [Một cú bấm thành 27 lời gọi](content/lessons/timeout-budget.md) (Hạn chờ và thử lại)
- [Đối tác chậm 20 giây, cả trang của mình sập](content/lessons/circuit-breaker.md) (Circuit breaker)
- [Đối tác vận chuyển chậm, trang đăng nhập cũng chết](content/lessons/bulkhead.md) (Vách ngăn)
- [Một tin hỏng chặn cả hàng đợi](content/lessons/poison-message.md) (Dead letter queue)
- [Khách kêu chậm, biểu đồ vẫn xanh](content/lessons/observability.md) (Bốn tín hiệu vàng)
- [Khách báo lỗi, tám service, log ở đâu?](content/lessons/distributed-tracing.md) (Truy vết phân tán)
- [Có máy dự phòng, tới lúc cần thì không chạy](content/lessons/chaos-drill.md) (Diễn tập sự cố)
- [Có backup mỗi đêm, không khôi phục được](content/lessons/backup-restore.md) (Sao lưu và khôi phục)

**Bảo mật**

- [Đổi số trên URL là xem được đơn của người khác](content/lessons/jwt-and-ownership.md) (Kiểm tra quyền trên dữ liệu)
- [Nút "Đăng nhập với Google" đưa token cho ai?](content/lessons/oauth-login.md) (OAuth 2.0 và OpenID Connect)
- [Mật khẩu database nằm trong git từ hai năm trước](content/lessons/secret-rotation.md) (Quản lý bí mật)
- [Vào được mạng trong là gọi được mọi thứ](content/lessons/zero-trust.md) (Zero trust và mTLS)
- [Công ty A mở lên thấy đơn của công ty B](content/lessons/multi-tenant.md) (Multi-tenant)

**Vận hành**

- [Image 1,4 GB cho một trang web tĩnh](content/lessons/docker-image.md) (Multi-stage build)
- [Mỗi lần deploy, vài khách thấy lỗi 502](content/lessons/graceful-shutdown.md) (Tắt êm và health check)
- [Bản mới lỗi, 100% khách cùng thấy](content/lessons/canary-release.md) (Canary, blue-green, rolling)
- [Muốn tắt một tính năng, phải deploy lại cả hệ thống](content/lessons/feature-flag.md) (Cờ tính năng)
- [Đổi tên một cột, trang chết 10 phút](content/lessons/zero-downtime-migration.md) (Mở rộng rồi thu hẹp)
- [Test xanh hết, ghép lại thì vỡ](content/lessons/contract-test.md) (Kiểm thử hợp đồng)
- [Máy chủ này ai cài, cài những gì?](content/lessons/infrastructure-as-code.md) (Hạ tầng bằng code)
- [Tạo một service mới mất ba tuần](content/lessons/golden-path.md) (Nền tảng nội bộ)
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
