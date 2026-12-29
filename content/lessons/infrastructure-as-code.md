---
title: Máy chủ này ai cài, cài những gì?
track: ops
order: 7
pattern: Infrastructure as code
level: Trung cấp
scenario: Máy chủ chính chết. Người dựng nó đã nghỉ việc. Tài liệu ghi "cài như máy cũ".
symptom: Không ai dám đụng vào máy chủ vì không dựng lại được
decision: Mọi thứ dựng bằng file trong git. Xem trước thay đổi, có người duyệt, rồi máy làm.
---

## Chuyện gì xảy ra

Hai năm sửa tay lúc nửa đêm: mở một cổng, tăng một giới hạn, cài một gói. Mỗi việc năm phút. Cộng lại thành một cái máy không ai tả được.

## Cách làm

```flow
Sửa file -> Xem trước: thêm 1, đổi 2, xóa 0 -> *Người duyệt -> Máy áp dụng
```

Bạn mô tả **kết quả mong muốn**, công cụ tự tìm ra việc phải làm. Chạy lần hai mà không đổi file thì không có gì xảy ra. Terraform và OpenTofu dựng máy, mạng, database. Ansible cài đặt bên trong máy. Kubernetes thì có file YAML hoặc Helm.

**Đọc kỹ dòng "xóa".** Đổi tên một database trong file, công cụ có thể hiểu là xóa cái cũ và tạo cái mới. Với database và kho file, bật chế độ cấm xóa.

**File trạng thái rất nhạy cảm.** Terraform ghi lại mọi thứ nó đã dựng vào một file, trong đó có thể có cả mật khẩu. Để ở kho chung, có mã hóa và có khóa để hai người không cùng chạy. Đừng commit vào git.

**Sửa tay lúc khẩn cấp thì được**, miễn là hôm sau đưa lại vào file. Cho máy so sánh mỗi đêm giữa file và thực tế, lệch thì báo.

Đang có sẵn hệ thống dựng tay thì đừng làm lại hết. Lấy một phần nhỏ, ví dụ DNS, đưa vào file trước. Rồi tới phần hay đổi nhất.

Phép thử cuối: dựng một môi trường mới hoàn toàn từ git. Mất bao lâu là biết mình đang ở đâu.

## Được và mất

| Được | Mất |
| --- | --- |
| Dựng lại được khi mất máy | Học công cụ, viết file lâu hơn sửa tay |
| Biết ai đổi gì, vì sao | Sai một dòng có thể xóa nhiều thứ |
| Môi trường thử giống thật | File trạng thái phải giữ cẩn thận |

## Tự kiểm tra

Bản xem trước ghi "1 to add, 1 to destroy" với database chính, dù bạn chỉ đổi tên. Làm gì?
- [x] Dừng lại, tìm cách đổi tên mà không phải xóa
- [ ] Áp dụng, vì có thêm lại một cái
- [ ] Chạy lại lần nữa xem có khác không
> Cái được thêm vào là một database trống.

## Đọc thêm

- [Terraform: moved block](https://developer.hashicorp.com/terraform/language/modules/develop/refactoring), HashiCorp
- [OpenTofu](https://opentofu.org/docs/intro/)
