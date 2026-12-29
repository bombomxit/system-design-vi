---
title: Phỏng vấn 45 phút, phút thứ hai đã vẽ Kafka
track: design
order: 1
pattern: Khung trả lời phỏng vấn
level: Cơ bản
scenario: Đề bài là "thiết kế ứng dụng chat". Ứng viên vẽ ngay mười khối. Tới phút 40 mới biết người hỏi chỉ cần chat hai người.
symptom: Có đề thiết kế mà không biết bắt đầu từ đâu
decision: Hỏi cho rõ, ước lượng, vẽ bản đơn giản nhất chạy được, rồi mới đào sâu chỗ khó nhất.
---

## Chuyện gì xảy ra

Người hỏi không chấm số khối bạn vẽ. Họ muốn biết bạn có hỏi đúng câu không, và có nói được vì sao chọn cái này mà bỏ cái kia không.

Ngoài đời cũng vậy. Làm rất tốt một thứ không ai cần thì vẫn là hỏng.

## Cách làm

```flow
Hỏi rõ: 5 phút -> Ước lượng: 5 phút -> *Bản đơn giản: 10 phút -> *Đào sâu: 20 phút -> Chỗ yếu: 5 phút
```

**Hỏi rõ.** Ai dùng, dùng để làm gì, ba việc chính là gì? Việc gì không làm? Chậm bao nhiêu thì khách bỏ đi? Mất một tin nhắn có sao không?

**Ước lượng.** Chỉ cần biết cỡ. Một triệu người dùng mỗi ngày, mỗi người gửi 20 tin là 20 triệu tin. Chia cho 86.400 giây được khoảng 230 tin mỗi giây, giờ cao điểm nhân ba là 700. Một database làm được. Con số này vừa cứu bạn khỏi việc chia database.

**Bản đơn giản.** Một máy chủ, một database, vài API chính. Đi hết một luồng từ lúc bấm nút tới lúc bên kia nhìn thấy.

**Đào sâu một hoặc hai chỗ.** Chọn chỗ khó nhất của đề. Với [chat](chat.md) là tin không mất và đúng thứ tự. Với [bảng tin](news-feed.md) là người có hai triệu người theo dõi. Mỗi lựa chọn nói đủ ba ý: cách khác là gì, được gì, mất gì.

**Tự chỉ ra chỗ yếu.** "Redis chết thì chỗ này chậm đi, và tôi sẽ đo bằng số này." Câu đó ghi điểm hơn thêm ba khối nữa.

Không biết thì nói không biết, rồi nói sẽ tìm hiểu bằng cách nào. Người hỏi thường nhận ra ngay khi bạn đoán.

## Được và mất

| Được | Mất |
| --- | --- |
| Không lạc đề | Mười phút đầu chưa có gì trên bảng |
| Có thời gian cho chỗ khó | Phải bỏ bớt những thứ bạn thích khoe |

## Tự kiểm tra

Ước lượng ra khoảng 50 lượt ghi mỗi giây. Nên làm gì với database?
- [ ] Chia ra 16 phần cho chắc
- [ ] Đổi sang một loại database phân tán
- [x] Dùng một database, nói rõ khi nào mới cần chia
> Con số nhỏ thì giải pháp nhỏ. Nói được ngưỡng phải đổi còn quý hơn vẽ sẵn thứ chưa cần.

## Đọc thêm

- [System Design Primer](https://github.com/donnemartin/system-design-primer)
