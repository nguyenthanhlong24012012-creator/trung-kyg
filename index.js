const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database giả lập danh sách tài khoản Blox Fruit
let accounts = [
    { id: 1, username: "BloxFruitPro123", level: 2550, beli: 5000000, fragments: 30000, fruit: "Leopard", status: "Online" },
    { id: 2, username: "NoobMaster", level: 1500, beli: 1200000, fragments: 5000, fruit: "Buddha", status: "Offline" }
];

// Đường dẫn tới thư mục chứa ảnh vật phẩm
const imageFolder = path.join(__dirname, 'public', 'aaaaaa');

// API lấy dữ liệu thống kê Dashboard
app.get('/api/dashboard', (req, res) => {
    res.json({
        totalAccounts: accounts.length,
        maxLevelAccounts: accounts.filter(a => a.level === 2550).length,
        totalBeli: accounts.reduce((sum, a) => sum + a.beli, 0)
    });
});

// API lấy danh sách tài khoản
app.get('/api/accounts', (req, res) => {
    res.json(accounts);
});

// API quét và lấy danh sách ảnh vật phẩm trong thư mục aaaaaa
app.get('/api/items', (req, res) => {
    if (fs.existsSync(imageFolder)) {
        const files = fs.readdirSync(imageFolder).filter(file => 
            file.endsWith('.jpeg') || file.endsWith('.jpg') || file.endsWith('.png') || file.endsWith('.JPG')
        );
        res.json(files);
    } else {
        res.json([]);
    }
});

// API nhận dữ liệu đồng bộ từ game qua Delta Executor
app.post('/api/sync-game', (req, res) => {
    const data = req.body;
    if(data && data.username) {
        const existingIndex = accounts.findIndex(a => a.username === data.username);
        if(existingIndex >= 0) {
            accounts[existingIndex] = { ...accounts[existingIndex], ...data };
        } else {
            accounts.push({ id: Date.now(), ...data });
        }
        console.log("Đã đồng bộ dữ liệu thành công cho tài khoản:", data.username);
        res.json({ success: true, message: "Sync successful" });
    } else {
        res.status(400).json({ success: false, message: "Invalid data" });
    }
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
