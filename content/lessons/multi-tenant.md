---
title: Công ty A mở lên thấy đơn của công ty B
track: security
order: 5
pattern: Multi-tenant
level: Nâng cao
scenario: Một phần mềm bán cho 200 công ty, chung một database. Có một truy vấn quên điều kiện tenant_id.
symptom: Dữ liệu của khách này lọt sang khách khác
decision: Đừng trông vào việc ai cũng nhớ thêm điều kiện. Để database tự chặn.
---

## Chuyện gì xảy ra

Code có 400 truy vấn. 399 cái đúng. Cái còn lại nằm trong một báo cáo ít dùng và không ai để ý, cho tới khi khách gọi.

## Cách làm

Chọn cách chia trước:

| Cách | Hợp khi | Đổi lại |
| --- | --- | --- |
| Chung bảng, có `tenant_id` | Nhiều khách nhỏ | Quên một điều kiện là lộ |
| Mỗi khách một schema | Vài chục khách | Migration chạy vài chục lần |
| Mỗi khách một database | Khách lớn, đòi tách riêng | Tốn tiền, tốn công trông |

Trộn cũng được: khách nhỏ ở chung, khách lớn ở riêng.

Ở chung thì bật khóa ngay trong Postgres:

```
ALTER TABLE don_hang ENABLE ROW LEVEL SECURITY;
ALTER TABLE don_hang FORCE ROW LEVEL SECURITY;
CREATE POLICY theo_cong_ty ON don_hang
  USING (tenant_id = current_setting('app.tenant_id')::uuid);
```

```flow
Token của khách -> Lấy mã công ty -> *Đặt vào giao dịch -> Truy vấn nào cũng tự bị lọc
```

- Đặt bằng `set_config('app.tenant_id', $1, true)` ở đầu mỗi giao dịch. Tham số `true` làm nó hết hiệu lực khi giao dịch xong, nên kết nối trả về bộ gom không mang mã của khách trước.
- Ứng dụng không được nối bằng superuser, vì superuser bỏ qua mọi luật này.
- Lấy mã công ty từ token đã kiểm chữ ký, không lấy từ tham số trên địa chỉ.

**Database không phải chỗ duy nhất:** khóa cache phải có mã công ty, đường dẫn file cũng vậy, và cả chỉ mục tìm kiếm, tin trong hàng đợi, file xuất ra Excel.

Viết một bài test chạy cho mọi API: đăng nhập công ty A, xin dữ liệu của công ty B, phải nhận 404.

## Được và mất

| Được | Mất |
| --- | --- |
| Quên điều kiện vẫn không lộ | Index phải bắt đầu bằng `tenant_id` |
| Thêm khách mới không cần dựng gì | Khách lớn có thể làm khách nhỏ chậm |

## Tự kiểm tra

Đã bật khóa theo dòng trong Postgres. Còn chỗ nào hay lộ nhất?
- [x] Cache dùng khóa không có mã công ty
- [ ] Mật khẩu của người dùng
- [ ] Log của database
> Kết quả của công ty A nằm trong cache với khóa `don-hang:trang-1`. Công ty B hỏi đúng khóa đó và nhận luôn.

## Đọc thêm

- [Row Security Policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html), PostgreSQL
