---
title: App điện thoại gọi 12 API để mở một màn hình
track: microservices
order: 8
pattern: API gateway và BFF
level: Trung cấp
scenario: Trang chủ của app cần dữ liệu từ 12 service, mạng 4G chập chờn nên mở mất 6 giây.
symptom: Một màn hình gọi quá nhiều API
decision: Gateway lo việc chung cho mọi request, BFF gom dữ liệu cho đúng một loại giao diện.
---

## Chuyện gì xảy ra

Mỗi lượt đi về trên 4G tốn chừng 50 đến 100 mili giây, có lượt gọi còn phải chờ lượt trước. Web thì cần nhiều cột hơn app, nên API chung cứ phình ra để chiều cả hai.

Mười hai service cũng đang tự kiểm tra đăng nhập, mỗi nơi một kiểu.

## Cách làm

```flow
App -> *Gateway -> BFF cho app -> 12 service | Điện thoại chỉ gọi một lần
Web -> *Gateway -> BFF cho web -> 12 service | Web nhận nhiều cột hơn
```

- **Gateway** làm việc giống nhau cho mọi request: kiểm tra token, giới hạn số lượt gọi, ghi log, chuyển đường.
- **BFF** thuộc nhóm làm giao diện. Nó gọi các service song song, cắt bớt và trả đúng thứ màn hình cần.

Đặt hạn chót cho cả màn hình, ví dụ 800 mili giây. Phần gợi ý sản phẩm không kịp thì trả về rỗng, đừng bắt cả trang chờ.

## Được và mất

| Được | Mất |
| --- | --- |
| Màn hình mở nhanh hơn | Thêm một chỗ có thể chết |
| Đổi service mà app không phải cập nhật | BFF dễ phình thành khối logic lớn |
| Kiểm tra đăng nhập ở một nơi | Dễ quên kiểm tra quyền trong từng service |

Giữ luật nghiệp vụ trong service. BFF chỉ gom và cắt.

## Tự kiểm tra

Luật "đơn trên 5 triệu cần duyệt" nên đặt ở đâu?
- [ ] Gateway
- [ ] BFF của app
- [x] Service đơn hàng
> Để ở BFF thì web và app có thể áp dụng hai luật khác nhau. Luật nằm cạnh dữ liệu mà nó bảo vệ.

## Đọc thêm

- [Backends for Frontends](https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends), Microsoft
- [API Gateway](https://microservices.io/patterns/apigateway.html), microservices.io
