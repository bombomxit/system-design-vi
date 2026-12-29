# System Design tiếng Việt

Trang tra cứu system design, kiến trúc phần mềm và microservices. Cần gì thì gõ tìm, hoặc mở thẳng một mục theo sách, theo môn. Bài nào cũng đọc riêng được trong khoảng hai phút: chuyện gì hỏng, cách làm, được gì và mất gì.

**[Mở trang học](https://bombomxit.github.io/system-design-vi/)**

[![Trang tra cứu: ô tìm kiếm, năm cuốn sách và danh sách bài theo từng môn](docs/man-hinh.png)](https://bombomxit.github.io/system-design-vi/)

*A free Vietnamese system design reference. Search it, or open any topic by book or by subject. Every page starts from an incident and stands on its own.*

## Có gì trong này

- **Tìm mọi thứ một chỗ:** gõ tên pattern hoặc chuyện đang gặp, không cần dấu.
- **Tra theo sách:** chọn cuốn đang đọc, mở thẳng chủ đề cần xem.
- **Tra theo môn:** kiến trúc, microservices, dữ liệu, chịu tải, bảo mật và vận hành.
- **Tra theo triệu chứng:** tìm dòng giống chuyện bạn đang gặp, ra pattern nên xem.
- **Sơ đồ bấm được:** tắt một khối, xem khách gặp chuyện gì và đọc cách chữa.
- **Kho link:** nguồn gốc đáng đọc, đã lọc trùng.
- **Không cần tài khoản:** dấu “đã đọc” lưu trên trình duyệt của bạn.

## Các bài học

<!-- bai-hoc -->
**Kiến trúc phần mềm**

- [Đặc tính kiến trúc](content/lessons/quality-attributes.md): Sếp bảo "phải nhanh", nhanh là bao nhiêu?
- [Modular monolith](content/lessons/monolith-or-microservices.md): Đừng tách microservices chỉ vì code rối
- [Layered (phân lớp)](content/lessons/layered-architecture.md): Thêm một ô nhập liệu, sửa bốn tầng
- [Coupling và cohesion](content/lessons/coupling.md): Sửa một dòng, vỡ năm chỗ
- [Microkernel (plugin)](content/lessons/plugin-architecture.md): Mỗi khách một kiểu, code toàn if
- [Service-based](content/lessons/service-based.md): Muốn tách ra, mà đội chỉ có sáu người
- [Space-based](content/lessons/space-based.md): Mở bán vé lúc 10 giờ, database chết lúc 10 giờ 01
- [Chọn kiểu kiến trúc](content/lessons/choose-style.md): Cả đội cãi nhau nên dùng kiến trúc nào
- [ADR (ghi quyết định)](content/lessons/decision-record.md): Sáu tháng sau, ai nhớ vì sao chọn Kafka?
- [Fitness function](content/lessons/fitness-function.md): Luật có trong wiki, code thì vẫn sai
- [Risk storming](content/lessons/risk-storming.md): Ai cũng thấy chỗ sẽ sập, không ai nói ra
- [C4 model](content/lessons/architecture-diagram.md): Sơ đồ ai cũng gật, mỗi người hiểu một kiểu
- [Định luật Conway](content/lessons/conway-law.md): Ba nhóm làm ra đúng ba service

**Microservices**

- [Bounded context](content/lessons/service-boundaries.md): Cắt service ở đâu cho khỏi dính nhau
- [Strangler fig](content/lessons/strangler-fig.md): Thay hệ thống cũ mà không phải tắt máy
- [Distributed monolith](content/lessons/distributed-monolith.md): Tách tám service, vẫn phải deploy cùng lúc
- [Sync hay async](content/lessons/sync-or-async.md): Đặt một đơn, chờ năm service trả lời
- [Database per service](content/lessons/shared-database.md): Đổi tên một cột, đội khác gọi điện
- [Event contract](content/lessons/event-contract.md): Đổi tên một trường, ba service chết lặng
- [Orchestration và choreography](content/lessons/orchestration-choreography.md): Đơn kẹt ở đâu, không ai trả lời được
- [API gateway và BFF](content/lessons/api-gateway-bff.md): App điện thoại gọi 12 API để mở một màn hình
- [API composition](content/lessons/api-composition.md): Một trang sản phẩm gọi bảy service
- [Anti-corruption layer](content/lessons/anti-corruption-layer.md): Hệ thống cũ gọi khách hàng là "KH_LOAI_2"
- [API versioning](content/lessons/api-versioning.md): App cũ trên máy khách không chịu cập nhật
- [Service discovery](content/lessons/service-discovery.md): Service đổi địa chỉ mỗi lần khởi động
- [Sidecar và service mesh](content/lessons/service-mesh.md): Mỗi service tự viết cách thử lại một kiểu
- [Micro frontend](content/lessons/micro-frontend.md): Năm nhóm sửa chung một trang web

**Bài toán hay gặp**

- [Khung trả lời phỏng vấn](content/lessons/interview-frame.md): Phỏng vấn 45 phút, phút thứ hai đã vẽ Kafka
- [Rút gọn link](content/lessons/url-shortener.md): Rút gọn link: tính trước, vẽ sau
- [Rate limiter](content/lessons/rate-limiter.md): Một khách gọi API 5.000 lần mỗi phút
- [Sinh ID phân tán](content/lessons/unique-id.md): Bốn máy cùng sinh ra đơn số 10001
- [Bảng tin (fan-out)](content/lessons/news-feed.md): Người có hai triệu người theo dõi vừa đăng bài
- [Chat thời gian thực](content/lessons/chat.md): Tin nhắn tới lộn xộn, có tin mất hẳn
- [Hệ thống thông báo](content/lessons/notification.md): Khách nhận năm thông báo giống hệt nhau lúc 3 giờ sáng
- [Gợi ý tìm kiếm (autocomplete)](content/lessons/autocomplete.md): Gõ một chữ, database chạy một truy vấn
- [Web crawler](content/lessons/web-crawler.md): Con bot lấy tin làm sập trang người ta
- [Đồng bộ file](content/lessons/file-sync.md): Sửa một chữ, tải lại cả file 2 GB
- [Xử lý video (pipes and filters)](content/lessons/video-pipeline.md): Tải video 800 MB mà không treo trình duyệt

**Chịu tải**

- [Stateless server](content/lessons/stateless-servers.md): Thêm máy chủ thứ hai, khách bị đăng xuất liên tục
- [Cache-aside](content/lessons/cache-aside.md): Redis chết lúc 9 giờ sáng, database chết theo
- [CDN và cache trình duyệt](content/lessons/cdn-cache.md): Deploy xong, khách vẫn thấy bản cũ
- [Backpressure](content/lessons/queue-backpressure.md): Hàng đợi dài thêm từng phút, không ngắn lại
- [Autoscaling](content/lessons/autoscaling.md): Đã bật tự thêm máy, vẫn sập lúc 9 giờ
- [Sharding và hot partition](content/lessons/hot-partition.md): Chia mười máy mà một máy vẫn cháy
- [Consistent hashing](content/lessons/consistent-hashing.md): Thêm một máy cache, 80% dữ liệu phải nạp lại

**Dữ liệu**

- [Bảng SQL hay JSON](content/lessons/data-model.md): Nhét hết vào một cột JSON, giờ không lọc nổi
- [Index trong Postgres](content/lessons/postgres-index.md): Đã có index mà truy vấn vẫn mất 4 giây
- [Connection pool](content/lessons/connection-pool.md): Database báo "too many clients"
- [Replication lag](content/lessons/replication-lag.md): Vừa đổi tên xong, tải lại thấy tên cũ
- [Write skew và ràng buộc](content/lessons/write-skew.md): Hai người cùng đặt được một phòng họp
- [Transactional outbox](content/lessons/outbox.md): Đơn đã lưu, email không bao giờ tới
- [Saga](content/lessons/booking-saga.md): Đã trả tiền vé, khách sạn báo hết phòng
- [Thứ tự message](content/lessons/message-ordering.md): Tin "đã hủy" tới trước tin "đã tạo"
- [CQRS](content/lessons/cqrs.md): Mở báo cáo là trang bán hàng đứng
- [Event sourcing](content/lessons/event-sourcing.md): Số dư sai, không ai biết sai từ hôm nào
- [Failover và split brain](content/lessons/failover-split-brain.md): Hai database cùng nghĩ mình là máy chính
- [Quorum và CAP](content/lessons/quorum.md): Ghi thành công rồi, đọc lại ra giá trị cũ
- [Clock skew (đồng hồ lệch)](content/lessons/clock-skew.md): Bản sửa mới hơn lại bị bản cũ đè
- [B-tree, LSM và lưu theo cột](content/lessons/storage-engine.md): Chọn database theo bài so sánh trên mạng
- [Batch và stream](content/lessons/replay-stream.md): Tính sai doanh thu suốt ba tuần, giờ tính lại sao?

**Chống sập**

- [Idempotency key](content/lessons/payments-retry.md): Bấm trả tiền, màn hình quay mãi. Tiền đi chưa?
- [Timeout và retry](content/lessons/timeout-budget.md): Một cú bấm thành 27 lời gọi
- [Circuit breaker](content/lessons/circuit-breaker.md): Đối tác chậm 20 giây, cả trang của mình sập
- [Bulkhead (vách ngăn)](content/lessons/bulkhead.md): Đối tác vận chuyển chậm, trang đăng nhập cũng chết
- [Dead letter queue](content/lessons/poison-message.md): Một tin hỏng chặn cả hàng đợi
- [Observability](content/lessons/observability.md): Khách kêu chậm, biểu đồ vẫn xanh
- [Distributed tracing](content/lessons/distributed-tracing.md): Khách báo lỗi, tám service, log ở đâu?
- [Chaos engineering](content/lessons/chaos-drill.md): Có máy dự phòng, tới lúc cần thì không chạy
- [Backup và khôi phục](content/lessons/backup-restore.md): Có backup mỗi đêm, không khôi phục được

**Bảo mật**

- [JWT và quyền trên dữ liệu](content/lessons/jwt-and-ownership.md): Đổi số trên URL là xem được đơn của người khác
- [OAuth 2.0 và OpenID Connect](content/lessons/oauth-login.md): Nút "Đăng nhập với Google" đưa token cho ai?
- [Quản lý secret](content/lessons/secret-rotation.md): Mật khẩu database nằm trong git từ hai năm trước
- [Zero trust và mTLS](content/lessons/zero-trust.md): Vào được mạng trong là gọi được mọi thứ
- [Multi-tenant](content/lessons/multi-tenant.md): Công ty A mở lên thấy đơn của công ty B

**Vận hành**

- [Docker image](content/lessons/docker-image.md): Image 1,4 GB cho một trang web tĩnh
- [Graceful shutdown và health check](content/lessons/graceful-shutdown.md): Mỗi lần deploy, vài khách thấy lỗi 502
- [Canary, blue-green, rolling](content/lessons/canary-release.md): Bản mới lỗi, 100% khách cùng thấy
- [Feature flag](content/lessons/feature-flag.md): Muốn tắt một tính năng, phải deploy lại cả hệ thống
- [Migration không downtime](content/lessons/zero-downtime-migration.md): Đổi tên một cột, trang chết 10 phút
- [Contract test](content/lessons/contract-test.md): Test xanh hết, ghép lại thì vỡ
- [Infrastructure as code](content/lessons/infrastructure-as-code.md): Máy chủ này ai cài, cài những gì?
- [Platform và golden path](content/lessons/golden-path.md): Tạo một service mới mất ba tuần
- [Rào chắn cho AI agent](content/lessons/ai-agent-guardrails.md): Cho AI tự sửa code mà không mất ngủ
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
