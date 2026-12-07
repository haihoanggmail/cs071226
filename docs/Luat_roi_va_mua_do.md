# Phố Công Nghệ – Luật rơi và mua đồ

Áp dụng cho người chơi ở chế độ offline và phòng mạng. Một màn được tính là một vòng (round). Trong TDM, nhiều lần hồi sinh vẫn thuộc cùng một vòng.

## Sát thương khi tiếp đất

Game đo độ chênh giữa mặt sàn rời chân và mặt sàn tiếp đất. Một tầng tương đương 3,6 m theo bản đồ Phố Công Nghệ. Mức phạt tính trên 100 HP tối đa và trừ trực tiếp vào máu hiện tại.

| Độ cao rơi | Máu bị trừ | Còn lại nếu bắt đầu với 100 HP |
|---|---:|---:|
| Dưới 1 tầng | 0 HP | 100 HP |
| 1 đến dưới 2 tầng | 5 HP | 95 HP |
| 2 đến dưới 3 tầng | 20 HP | 80 HP |
| 3 đến dưới 4 tầng | 40 HP | 60 HP |
| 4 đến dưới 5 tầng | 50 HP | 50 HP |
| Từ 5 tầng (18 m) | Toàn bộ máu hiện tại | 0 HP |

Nhảy tại chỗ và đi cầu thang bình thường an toàn. Từ lầu 3 đáp xuống lầu 2 mất 5 HP, từ lầu 3 đáp thẳng xuống trệt mất 40 HP. Nếu chỉ còn 15 HP, rơi hai tầng sẽ tử vong dù còn đủ giáp. Trò chơi cho phép sai số 12 cm ở mốc chuyển tầng để tính cả vỉa hè và gờ sàn. Thang máy đặt lại mốc độ cao khi đến nơi. Sân thượng tòa HCH hiện ở cao độ 14,4 m, tương đương mức bốn tầng khi rơi xuống trệt.

## Mua đồ

- Mỗi vòng mở mua trong 60 giây kể từ lúc xuất phát, bao gồm thời gian đứng chờ đầu vòng. Đến đúng giây thứ 60, giao dịch bị từ chối.
- Người chơi phải còn sống và đứng cách điểm xuất phát cá nhân đầu vòng tối đa 15 m. Khoảng cách tính cả chiều cao. Quy ước một bước dài 0,75 m.
- Có thể ra khỏi vùng rồi quay về mua nếu còn thời gian. Phím B, phím mua nhanh và F2 mua lại đều chịu cùng luật.
- Mỗi người mua tối đa 3 bom nổ (frag) mỗi vòng và mang tối đa 3 quả cùng lúc. Chỉ giao dịch thành công mới tính lượt. Ném bom, chết hoặc hồi sinh trong vòng vẫn giữ số đã mua. Đầu vòng mới, số lượt mua trở về 0. Bom còn mang được xử lý theo luật giữ trang bị sẵn có của chế độ.
- Bom khói có giới hạn mang riêng là 1 quả. Mua theo giá hiện có của từng chế độ. Trong cửa hàng có số bom nổ đã mua trong vòng, HUD hiển thị số còn mang.

## Chạy và kiểm tra

Trên Windows, giải nén toàn bộ ZIP rồi chạy `CHAY-GAME-1-CLICK.bat` tại thư mục gốc như bản trước. Máy chủ và mọi máy khách nên dùng cùng bản cập nhật.

Mã luật dùng chung nằm ở `server/src/game/roundRules.js`. Chạy `node client/test/roundRules.mjs` từ thư mục gốc bằng Node.js 22.18+ để kiểm tra đường xử lý rơi và mua đồ trên cả offline lẫn máy chủ.
