---
title: Image 1,4 GB cho một trang web tĩnh
track: ops
order: 1
pattern: Multi-stage build
level: Cơ bản
scenario: Mỗi lần sửa một chữ, CI cài lại toàn bộ thư viện và đẩy lên một image 1,4 GB.
symptom: Build Docker chậm, image quá nặng
decision: Build ở một tầng, chạy ở tầng khác, và xếp thứ ít đổi lên trước.
---

## Chuyện gì xảy ra

Docker lưu lại từng bước. Một bước đổi thì mọi bước sau chạy lại. `COPY . .` nằm trước bước cài thư viện, nên sửa một chữ là cài lại từ đầu.

Image cuối còn giữ cả trình biên dịch, thư viện dev và thư mục `.git`. Nặng, chậm và cho kẻ xấu nhiều đồ nghề hơn.

## Cách làm

```
FROM oven/bun:1 AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
```

```flow
Tầng build: Bun, thư viện, code -> *dist -> Tầng chạy: nginx | Chỉ dist đi sang image cuối
```

- **`.dockerignore`** có ít nhất `node_modules`, `.git`, `.env`.
- **Không đưa bí mật vào `ARG` hay `ENV`.** Chúng nằm lại trong image. Lúc build cần token thì dùng `--mount=type=secret`.
- **Đừng chạy bằng root.** Thêm `USER` cho ứng dụng của bạn.
- **Ghim phiên bản** image gốc và cập nhật có chủ đích, tránh `latest`.
- **Có đường kiểm tra sức khỏe.** Docker dùng `HEALTHCHECK`, Kubernetes bỏ qua nó và dùng probe riêng.

## Được và mất

| Được | Mất |
| --- | --- |
| Build lại nhanh khi chỉ sửa code | Dockerfile dài hơn một chút |
| Image nhỏ, tải nhanh lúc mở rộng | Image gọn thiếu công cụ để dò lỗi bên trong |
| Ít lỗ hổng hơn | Phải cập nhật image gốc đều đặn |

## Tự kiểm tra

Vì sao chép package.json và cài thư viện trước khi chép code?
- [x] Sửa code thì Docker dùng lại được bước cài thư viện
- [ ] Docker bắt buộc như vậy
- [ ] Để image nhỏ hơn
> Thư viện ít đổi, code đổi liên tục. Thứ ít đổi đứng trước thì được dùng lại nhiều nhất.

## Đọc thêm

- [Multi-stage builds](https://docs.docker.com/build/building/multi-stage/), Docker
- [Building best practices](https://docs.docker.com/build/building/best-practices/), Docker
