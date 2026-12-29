import type { Lesson, Track } from './types'

export const tracks: Track[] = [
  { id: 'foundation', title: 'Tư duy nền tảng', eyebrow: '01 · Foundation', description: 'Bắt đầu từ yêu cầu, ràng buộc và trade-off thay vì từ công nghệ.', accent: 'signal-gold' },
  { id: 'scale', title: 'Khả năng mở rộng', eyebrow: '02 · Scale', description: 'Phân tải, xử lý dài hạn và phối hợp công việc khi lưu lượng tăng.', accent: 'signal-blue' },
  { id: 'data', title: 'Dữ liệu & hiệu suất', eyebrow: '03 · Data', description: 'Giữ dữ liệu nhất quán, quan sát được và sẵn sàng cho đường đọc.', accent: 'signal-red' },
  { id: 'reliability', title: 'Độ tin cậy', eyebrow: '04 · Resilience', description: 'Thiết kế failure mode trước khi sự cố biến thành outage.', accent: 'signal-mint' },
]

export const lessons: Lesson[] = [
  {
    id: 'url-shortener', trackId: 'foundation', pattern: 'System thinking', title: 'Dịch vụ rút gọn URL: bắt đầu từ yêu cầu',
    scenario: 'Một trường đại học phát hàng triệu đường dẫn cho tuyển sinh và tài liệu nội bộ.', duration: '18 phút', level: 'Nền tảng',
    problem: 'Mã phải duy nhất, redirect nhanh và các liên kết đã phát không được đổi hành vi.',
    outcome: 'Tách rõ đường tạo mã và đường redirect; biết lúc nào cache là cần thiết.',
    decision: 'Ưu tiên contract, lưu vết và chỉ số trước khi thêm queue hay sharding.',
  },
  {
    id: 'video-pipeline', trackId: 'scale', pattern: 'Pipes & filters', title: 'Xử lý video: từ tệp gốc đến bản phát',
    scenario: 'Người học tải một video 800 MB và cần xem thumbnail, 360p, 720p sau đó.', duration: '24 phút', level: 'Trung cấp',
    problem: 'Một HTTP request không thể an toàn gánh validation, transcoding và publish.',
    outcome: 'Biết chia stage, lưu trạng thái công việc và retry mỗi stage độc lập.',
    decision: 'Đưa tác vụ dài ra nền, giữ API upload ngắn và observable.',
  },
  {
    id: 'booking-saga', trackId: 'data', pattern: 'Saga', title: 'Đặt chuyến đi khi không có transaction xuyên dịch vụ',
    scenario: 'Một booking kết hợp vé máy bay, phòng khách sạn và thanh toán của ba dịch vụ.', duration: '28 phút', level: 'Nâng cao',
    problem: 'Không có database transaction bao trùm; một bước thất bại sau khi bước trước thành công.',
    outcome: 'Phân biệt compensation với rollback và chọn choreography hay orchestration.',
    decision: 'Mỗi hành động có một compensation rõ ràng, idempotent và ghi audit.',
  },
  {
    id: 'payments-retry', trackId: 'reliability', pattern: 'Idempotency + retry', title: 'Payment timeout không đồng nghĩa thanh toán thất bại',
    scenario: 'Cổng thanh toán đã nhận tiền nhưng ứng dụng mất response vì network timeout.', duration: '20 phút', level: 'Trung cấp',
    problem: 'Retry mù quáng có thể thu tiền hai lần, còn từ bỏ quá sớm làm trạng thái kẹt.',
    outcome: 'Thiết kế idempotency key, backoff và endpoint truy vấn trạng thái.',
    decision: 'Retry là chính sách có giới hạn; trạng thái cuối phải được xác minh từ nguồn thẩm quyền.',
  },
  {
    id: 'outbox', trackId: 'data', pattern: 'Transactional outbox', title: 'Publish event không để lọt khe giữa commit và broker',
    scenario: 'Hệ thống cần gửi email và cập nhật read model sau khi trạng thái đơn hàng thay đổi.', duration: '22 phút', level: 'Nâng cao',
    problem: 'Commit database xong nhưng broker lỗi, hoặc event được gửi trước khi transaction bền vững.',
    outcome: 'Hiểu outbox relay, at-least-once delivery và consumer idempotency.',
    decision: 'Ghi dữ liệu nghiệp vụ và ý định phát event trong cùng transaction.',
  },
  {
    id: 'circuit-breaker', trackId: 'reliability', pattern: 'Circuit breaker', title: 'Ngăn một dependency chậm kéo sập cả hệ thống',
    scenario: 'Dịch vụ báo giá của đối tác bắt đầu trả response sau 20 giây vào giờ cao điểm.', duration: '16 phút', level: 'Trung cấp',
    problem: 'Request treo làm cạn connection pool và làm lỗi lan tới các tính năng không liên quan.',
    outcome: 'Đặt timeout, ngưỡng mở mạch và fallback đúng ngữ cảnh.',
    decision: 'Bảo vệ tài nguyên trước; fallback phải nói rõ dữ liệu có thể cũ hoặc thiếu.',
  },
]

export const glossary = [
  ['Idempotency', 'Gửi lại cùng một thao tác nhiều lần vẫn cho cùng kết quả có thể quan sát.'],
  ['Backpressure', 'Tín hiệu buộc upstream giảm tốc khi downstream đang quá tải.'],
  ['SLO', 'Mục tiêu mức dịch vụ đo được; là cơ sở để quyết định trade-off.'],
  ['Compensation', 'Hành động nghiệp vụ bù trừ cho một bước đã hoàn tất, không phải rollback database.'],
]

export const quiz = [
  {
    question: 'Khi payment request timeout sau khi người dùng bấm trả tiền, phản ứng đầu tiên an toàn nhất là gì?',
    choices: ['Tạo payment request mới ngay', 'Tra cứu trạng thái bằng idempotency key', 'Đánh dấu đơn thất bại', 'Tăng timeout lên vô hạn'],
    answer: 1,
    explanation: 'Timeout chỉ nói rằng client chưa nhận response. Nguồn thanh toán có thể đã xử lý request.',
  },
  {
    question: 'Transactional outbox chủ yếu loại bỏ rủi ro nào?',
    choices: ['Query read model chậm', 'Database bị đầy', 'Commit dữ liệu và publish event bị lệch nhau', 'Cache miss'],
    answer: 2,
    explanation: 'Outbox ghi ý định phát event trong cùng transaction với dữ liệu nghiệp vụ.',
  },
  {
    question: 'Circuit breaker được mở để làm gì?',
    choices: ['Gọi dependency nhiều hơn', 'Chặn nhanh các lời gọi tiếp theo khi dependency đang lỗi', 'Xoá queue', 'Tăng replica tự động'],
    answer: 1,
    explanation: 'Mục tiêu là giữ tài nguyên của hệ thống chính và cho dependency thời gian hồi phục.',
  },
]
