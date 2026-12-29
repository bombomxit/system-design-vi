# System Design tiếng Việt

Trang học tĩnh, chạy trên GitHub Pages. Nội dung là Markdown và JSON trong `content/`, được đọc lúc build.

## Khi được nhờ thêm link hoặc thêm bài

1. Có danh sách link: chạy `bun run add <link hoặc file>`, thêm `--track` nếu biết tuyến. Lệnh tự bỏ trùng. Sau đó thêm `note` một câu cho link mới trong `content/resources.json`.
2. Cần bài mới: tìm trong `content/lessons/` trước. Chủ đề đã có thì bổ sung vào bài cũ, đừng tạo bài thứ hai.
3. Chưa có thì `bun run new "Tên bài" --track <tuyến>`, viết theo [CONTRIBUTING.md](CONTRIBUTING.md), rồi xóa `draft: true`.
4. Bài mới khớp với chủ đề nào trong `content/books.json` thì ghi tên bài vào đó, để trang "Theo sách" có bài đi kèm.
5. Chạy `bun run check && bun test && bun run build`. Lệnh `check` tự cập nhật danh sách bài trong README.

## Không được

- Chép hoặc dịch nguyên văn sách, slide, khóa học có bản quyền. Chỉ lấy chủ đề rồi viết lại từ đầu.
- Đưa lên link riêng tư, link cần đăng nhập, bản dịch lậu, tên công ty hoặc dữ liệu nội bộ. Link chỉ để dùng riêng thì ghi vào `content/private-links.txt`, file này không lên Git.
- Đoán số liệu. Con số trong bài phải tính lại được hoặc có nguồn.

## Bản đồ

- `scripts/content.ts`: đọc và kiểm tra nội dung, vẽ sơ đồ `flow`, so link trùng.
- `scripts/cli.ts`: các lệnh `add`, `new`, `check`.
- `vite.config.ts`: đưa nội dung vào trang qua `virtual:content`.
- `src/App.tsx`: các trang, đường dẫn dạng `#/bai/<ten-bai>`.
- `src/SystemMap.tsx`, `src/system-map.ts`: sơ đồ bấm để tắt ở trang chủ.
