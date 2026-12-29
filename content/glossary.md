# Thuật ngữ

Thêm một dòng theo mẫu `- **Từ**: nghĩa`. Trang web tự xếp theo bảng chữ cái.

- **ADR**: Trang ghi một quyết định kiến trúc: bối cảnh, lựa chọn và hệ quả.
- **Backoff**: Mỗi lần thử lại thì chờ lâu hơn lần trước, để bên kia kịp hồi.
- **Backpressure**: Bên nhận báo "chậm lại" khi xử lý không kịp, thay vì để hàng đợi đầy mãi.
- **BFF**: Backend riêng cho một loại giao diện, gom sẵn dữ liệu cho đúng màn hình cần.
- **Bounded context**: Vùng nghiệp vụ mà trong đó mỗi từ chỉ có một nghĩa.
- **Bulkhead**: Vách ngăn tài nguyên, một phần cạn kết nối thì phần khác vẫn chạy.
- **Cache stampede**: Một khóa cache hết hạn, hàng nghìn request cùng lao xuống database.
- **CDC**: Đọc nhật ký thay đổi của database để biết dòng nào vừa đổi.
- **Circuit breaker**: Cầu dao tự ngừng gọi một dịch vụ đang hỏng, lát sau cho thử lại.
- **Compensation**: Hành động bù cho một bước đã xong, như hoàn tiền. Bước cũ vẫn còn trong lịch sử.
- **CQRS**: Tách phần ghi và phần đọc thành hai mô hình khác nhau.
- **Dead letter queue**: Nơi để riêng những việc thử mãi không được, chờ người xem.
- **Eventual consistency**: Các bản dữ liệu có lúc lệch nhau, rồi sẽ khớp nếu không ai ghi thêm.
- **Failover**: Chuyển sang máy dự phòng khi máy chính chết.
- **Idempotency**: Làm một lần hay mười lần đều ra cùng kết quả.
- **Jitter**: Chút ngẫu nhiên cộng vào thời gian chờ, để nhiều máy không cùng thử lại một nhịp.
- **Kế hoạch chạy**: Cách database định tìm dữ liệu cho một câu truy vấn, xem bằng EXPLAIN.
- **LSN**: Vị trí trong nhật ký ghi của PostgreSQL, dùng để biết bản sao đã chép tới đâu.
- **Outbox**: Bảng chứa sự kiện chờ gửi, ghi chung transaction với dữ liệu chính.
- **p95**: 95% số lượt nhanh hơn con số này. Cho thấy những khách chậm mà trung bình giấu đi.
- **Replication lag**: Độ trễ từ lúc máy chính ghi đến lúc bản sao có dữ liệu.
- **Saga**: Chuỗi bước qua nhiều service, mỗi bước có cách bù khi bước sau hỏng.
- **Sharding**: Chia một bảng ra nhiều máy theo một khóa.
- **SLO**: Mục tiêu chất lượng đo được, như 99,9% lượt thanh toán thành công.
- **Strangler fig**: Thay hệ thống cũ từng phần sau một lớp chuyển hướng.
- **Tail latency**: Độ trễ của nhóm request chậm nhất, thường xem ở p99.
- **Write skew**: Hai transaction cùng kiểm tra đúng, cùng ghi, và gộp lại thì sai luật.
