---
title: Sửa một chữ, tải lại cả file 2 GB
track: design
order: 10
pattern: Đồng bộ file
level: Nâng cao
scenario: Khách sửa một trang trong file thiết kế 2 GB. Ứng dụng tải lên lại từ đầu, rớt mạng ở 90% thì làm lại.
symptom: Tải file lớn hay đứt, sửa ít mà truyền nhiều
decision: Cắt file thành khối, chỉ gửi khối thay đổi, và giữ phiên bản để xử lý khi hai người cùng sửa.
---

## Chuyện gì xảy ra

Coi file là một cục thì thay đổi nhỏ nhất cũng tốn bằng cả file. Hai máy cùng sửa lúc mất mạng thì máy lưu sau xóa mất phần của máy lưu trước.

## Cách làm

Cắt file thành khối 4 MB, mỗi khối có mã băm. File chỉ còn là một danh sách mã.

```flow
File 2 GB -> Cắt khối, băm -> *Máy chủ thiếu khối nào? -> Chỉ gửi khối đó
Gửi xong -> *Ghi phiên bản mới -> Báo máy khác | Đổi danh sách khối trong một transaction
```

2 GB là khoảng 512 khối. Sửa một chỗ thường chỉ đổi một khối, nên gửi 4 MB thay vì 2 GB. Rớt mạng thì gửi tiếp từ khối còn thiếu.

Cắt đều có một điểm yếu: chèn một byte vào đầu file thì mọi khối phía sau đều lệch. Loại file hay bị chèn thì cắt theo nội dung, tốn CPU hơn.

**Hai người cùng sửa:** khi lưu, gửi kèm "tôi sửa từ phiên bản 7". Máy chủ đang ở 8 thì từ chối. Với tài liệu chữ có thể trộn lại. Với file thiết kế thì tạo bản sao tên "bản của An, 14:05" và để người ta tự chọn. Đừng bao giờ âm thầm bỏ một bản.

**Tách hai loại dữ liệu.** Khối nằm ở kho file như S3. Tên file, thư mục, quyền và phiên bản nằm trong Postgres. Trình duyệt gửi khối thẳng lên kho bằng link tạm, không đi vòng qua API.

**Dùng chung khối giữa các khách** thì tiết kiệm chỗ, nhưng có thể để lộ rằng ai đó đã có file này. Chỉ gộp trong cùng một khách là an toàn hơn. Khi xóa, kiểm tra không còn phiên bản nào dùng khối rồi mới dọn.

## Được và mất

| Được | Mất |
| --- | --- |
| Sửa ít gửi ít | Nhiều khối nhỏ, nhiều thứ phải theo dõi |
| Lùi về phiên bản cũ rất rẻ | Phải dọn khối không ai dùng |
| Mất mạng tải tiếp được | Máy khách phức tạp hơn |

## Tự kiểm tra

Hai người cùng sửa một file thiết kế lúc mất mạng. Khi có mạng lại thì sao?
- [ ] Giữ bản lưu sau
- [x] Giữ cả hai, đặt tên rõ là của ai và lúc nào
- [ ] Giữ bản nặng hơn
> File nhị phân không trộn tự động được. Mất chỗ lưu thì rẻ, mất một ngày làm việc của người ta thì không.

## Đọc thêm

- [Streaming file synchronization](https://dropbox.tech/infrastructure/streaming-file-synchronization), Dropbox
- [S3 multipart upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html), AWS
