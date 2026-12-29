---
title: Luật có trong wiki, code thì vẫn sai
track: architecture
order: 10
pattern: Fitness function
level: Trung cấp
scenario: Wiki ghi "module đơn hàng không được đọc bảng kho". Sáu tháng sau có 14 chỗ vi phạm.
symptom: Kiến trúc trôi dần, không ai để ý
decision: Biến mỗi luật kiến trúc quan trọng thành một bài kiểm tra chạy trong CI.
---

## Chuyện gì xảy ra

Không ai cố tình phá. Hạn gấp, một câu truy vấn chéo giải quyết được ngay, review lại đang bận. Mỗi lần một chút. Tới lúc cần tách module thì đã không tách nổi.

## Cách làm

Luật nào máy kiểm tra được thì giao cho máy.

```flow
Sửa code -> CI -> *Kiểm tra kiến trúc -> Cho gộp
```

| Luật | Cách đo |
| --- | --- |
| Không gọi chéo module | Quét import, ví dụ bằng dependency-cruiser |
| Không có vòng phụ thuộc | Cùng công cụ đó |
| Trang mở nhanh | Bản build JS không quá 200 kB sau nén |
| API không phình | 95% lượt gọi dưới 300 ms khi chạy tải thử |
| Không mang lỗ hổng đã biết | Quét thư viện mỗi đêm |

Ví dụ một luật import:

```
{
  name: 'don-hang-khong-dung-kho',
  severity: 'error',
  from: { path: '^src/orders' },
  to:   { path: '^src/inventory/(?!public)' }
}
```

Dự án cũ đã có sẵn 14 chỗ vi phạm thì ghi chúng vào danh sách bỏ qua, và chỉ chặn chỗ mới. Danh sách đó chỉ được ngắn đi.

Lỗi phải nói cách sửa. "Gọi qua `inventory/public.ts`" có ích hơn nhiều so với "vi phạm luật số 7".

## Được và mất

| Được | Mất |
| --- | --- |
| Biết ngay lúc luật bị phá | CI chậm hơn một chút |
| Review bớt phải soi chuyện vặt | Luật cứng quá thì mọi người tìm cách lách |
| Người mới học luật từ lỗi báo | Phải có người sửa luật khi nó hết đúng |

## Tự kiểm tra

Dự án đang có 14 chỗ vi phạm. Bật kiểm tra thế nào?
- [ ] Chờ sửa hết 14 chỗ rồi mới bật
- [ ] Bật mức cảnh báo, không chặn
- [x] Bỏ qua 14 chỗ cũ, chặn mọi chỗ mới
> Chờ sửa hết thì sẽ không bao giờ bật. Cảnh báo không chặn thì tuần sau có chỗ thứ 15.

## Đọc thêm

- [dependency-cruiser](https://github.com/sverweij/dependency-cruiser), cho JavaScript và TypeScript
- [ArchUnit](https://www.archunit.org/), cho Java
