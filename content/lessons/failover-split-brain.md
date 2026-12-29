---
title: Hai database cùng nghĩ mình là máy chính
track: data
order: 11
pattern: Failover và split brain
level: Nâng cao
scenario: Mạng chập chờn 40 giây. Máy phụ tự lên làm chính. Máy chính cũ vẫn sống và vẫn nhận ghi.
symptom: Sau khi chuyển máy, dữ liệu lệch hoặc mất vài đơn
decision: Cần đa số đồng ý mới được lên làm chính, và phải chặn được máy cũ trước khi máy mới nhận ghi.
---

## Chuyện gì xảy ra

Máy phụ không thấy máy chính. Có hai khả năng: máy chính chết, hoặc chỉ là mạng giữa hai máy đứt. Từ chỗ nó đứng, hai trường hợp giống hệt nhau.

Nó đoán sai thì có hai máy chính. Khách ghi vào cả hai, và lúc mạng thông lại thì không trộn được.

## Cách làm

```flow
Máy chính im lặng -> Ba nơi bỏ phiếu -> *Chặn máy cũ -> Máy phụ lên thay
```

**Hỏi đa số.** Cần ít nhất ba nơi bỏ phiếu, ở ba chỗ khác nhau. Bên nào có hai phiếu thì được làm chính. Hai bên không thể cùng có đa số. Hai nơi bỏ phiếu thì không giải quyết được gì.

**Chặn máy cũ.** Máy chính giữ một quyền có hạn, ví dụ 30 giây, và phải xin lại liên tục. Không xin được thì nó tự thôi nhận ghi.

**Đánh số nhiệm kỳ.** Mỗi lần đổi máy chính thì số tăng lên một. Nơi nhận dữ liệu từ chối lệnh mang số cũ. Nhờ vậy một máy bị treo rồi tỉnh dậy cũng không phá được gì. Khóa phân tán cũng cần con số này.

**Có thể mất vài giao dịch.** Sao chép bất đồng bộ thì máy phụ thường chậm hơn một chút, và phần chưa kịp chép sẽ mất. Không chấp nhận được với dữ liệu tiền bạc thì bật sao chép đồng bộ cho phần đó, đổi lại mỗi lần ghi chậm hơn.

Với Postgres, đừng tự viết. Patroni và các dịch vụ có người quản lý đã xử lý những chuyện này. Việc của bạn là diễn tập chuyển máy, và ứng dụng phải tự nối lại được.

## Được và mất

| Được | Mất |
| --- | --- |
| Máy chính chết mà không cần người thức dậy | Cần thêm nơi bỏ phiếu |
| Không có hai máy chính | Mất đa số thì ngừng nhận ghi, dù máy vẫn sống |

## Tự kiểm tra

Vì sao cần ba nơi bỏ phiếu thay vì hai?
- [x] Hai nơi mất liên lạc với nhau thì không bên nào có đa số
- [ ] Ba nơi thì nhanh hơn
- [ ] Để có thêm một bản sao dữ liệu
> Với ba nơi, mạng đứt kiểu gì cũng có tối đa một bên giữ được hai phiếu.

## Đọc thêm

- [How to do distributed locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html), Martin Kleppmann, phần fencing token
- [Patroni](https://patroni.github.io/latest/), cho PostgreSQL
