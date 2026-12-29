export type NodeId = 'client' | 'api' | 'cache' | 'db' | 'broker' | 'worker' | 'pay' | 'partner'

type MapNode = { id: NodeId; label: string; role: string; wide: [number, number]; narrow: [number, number] }

/** Tọa độ tính theo phần trăm khung: `wide` cho màn rộng, `narrow` cho điện thoại. */
export const nodes: MapNode[] = [
  { id: 'client', label: 'Khách', role: 'Trình duyệt', wide: [10, 50], narrow: [50, 8] },
  { id: 'api', label: 'API', role: 'Máy chủ', wide: [35, 50], narrow: [50, 31] },
  { id: 'cache', label: 'Redis', role: 'Cache', wide: [62, 16], narrow: [17, 56] },
  { id: 'db', label: 'Postgres', role: 'Database', wide: [62, 50], narrow: [50, 56] },
  { id: 'broker', label: 'Kafka', role: 'Hàng đợi', wide: [88, 33], narrow: [50, 81] },
  { id: 'worker', label: 'Worker', role: 'Việc nền', wide: [88, 67], narrow: [83, 81] },
  { id: 'pay', label: 'Thanh toán', role: 'Bên ngoài', wide: [62, 84], narrow: [83, 56] },
  { id: 'partner', label: 'Đối tác', role: 'Báo giá', wide: [35, 88], narrow: [83, 31] },
]

export const edges: { from: NodeId; to: NodeId; later?: boolean }[] = [
  { from: 'client', to: 'api' },
  { from: 'api', to: 'cache' },
  { from: 'api', to: 'db' },
  { from: 'api', to: 'pay' },
  { from: 'api', to: 'partner' },
  { from: 'db', to: 'broker', later: true },
  { from: 'broker', to: 'worker', later: true },
]

type Failure = { title: string; seen: string; why: string; hurts: NodeId[]; lesson: string }

export const failures: Record<Exclude<NodeId, 'client'>, Failure> = {
  api: {
    title: 'API chết',
    seen: 'Khách thấy trang trắng.',
    why: 'Chỉ có một bản chạy, và không ai kiểm tra nó còn sống không để thay bản khác.',
    hurts: ['client'],
    lesson: 'docker-image',
  },
  cache: {
    title: 'Redis chết',
    seen: 'Trang chủ chậm dần rồi đứng hẳn.',
    why: 'Mọi lượt đọc dồn xuống Postgres cùng lúc. Database nghẽn, API chờ theo.',
    hurts: ['db', 'api', 'client'],
    lesson: 'cache-aside',
  },
  db: {
    title: 'Postgres chết',
    seen: 'Khách không đặt được đơn nào.',
    why: 'Chuyển sang máy dự phòng thì cứu được, nhưng vài giao dịch cuối có thể chưa kịp chép sang.',
    hurts: ['api', 'client', 'broker'],
    lesson: 'replication-lag',
  },
  broker: {
    title: 'Kafka chết',
    seen: 'Đơn vẫn đặt được, nhưng email không tới và kho không hay biết.',
    why: 'Lưu đơn xong mới gửi sự kiện, nên sự kiện mất luôn nếu không ghi lại ở đâu.',
    hurts: ['worker'],
    lesson: 'outbox',
  },
  worker: {
    title: 'Worker chết',
    seen: 'Video đứng mãi ở "Đang xử lý".',
    why: 'Việc đang làm dở phải giao lại cho máy khác, và làm lại mà không ra hai kết quả.',
    hurts: ['broker'],
    lesson: 'video-pipeline',
  },
  pay: {
    title: 'Cổng thanh toán không trả lời',
    seen: 'Khách bấm trả tiền, màn hình quay mãi.',
    why: 'Không ai biết tiền đã trừ chưa. Thử lại sai cách là trừ hai lần.',
    hurts: ['api', 'client'],
    lesson: 'payments-retry',
  },
  partner: {
    title: 'Đối tác chậm 20 giây',
    seen: 'Trang đăng nhập cũng không vào được.',
    why: 'Mọi kết nối của API đứng chờ đối tác, việc không liên quan cũng hết chỗ.',
    hurts: ['api', 'client'],
    lesson: 'circuit-breaker',
  },
}
