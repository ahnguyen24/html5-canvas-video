const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Phục vụ các file tĩnh (html, mp4, css...) trong thư mục hiện tại
app.use(express.static(path.join(__dirname, '')));

// Lắng nghe cổng 3000
app.listen(PORT, () => {
    console.log(`Server đang chạy tại: http://localhost:${PORT}`);
    console.log(`Mở trình duyệt và truy cập link trên để xem kết quả!`);
});