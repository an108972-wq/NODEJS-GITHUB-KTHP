require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs'); 

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public'))); // Cho phép dùng thư mục public/images


const dbPath = path.join(__dirname, 'database.json');
const readDB = () => JSON.parse(fs.readFileSync(dbPath, 'utf8'));
const writeDB = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');


app.get('/register', (req, res) => res.render('register'));
app.get('/login', (req, res) => res.render('login'));
app.get('/', (req, res) => res.redirect('/login'));

app.get('/dashboard', (req, res) => {
    const db = readDB();
    res.render('dashboard', { items: db.items });
});


app.post('/api/auth/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !password) return res.send('<h3>Lỗi: Vui lòng nhập đủ thông tin!</h3><a href="/register">Quay lại</a>');

        const db = readDB();
        if (db.users.find(u => u.username === username)) {
            return res.send('<h3>Lỗi: Tài khoản này đã có người đăng ký!</h3><a href="/register">Quay lại</a>');
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        db.users.push({ username, email, password: hashedPassword });
        writeDB(db);
        res.redirect('/login');
    } catch (error) {
        res.send('Lỗi hệ thống: ' + error.message);
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const db = readDB();
        
        const user = db.users.find(u => u.username === username);
        if (!user) return res.send('<h3>Lỗi: Không tìm thấy tài khoản!</h3><a href="/login">Quay lại</a>');

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.send('<h3>Lỗi: Sai mật khẩu!</h3><a href="/login">Quay lại</a>');

        res.redirect('/dashboard');
    } catch (error) {
        res.send('Lỗi hệ thống: ' + error.message);
    }
});



// 1. THÊM ĐỒ DÙNG
app.post('/items/add', (req, res) => {
    const { name, category, image } = req.body; 
    if (name) {
        const db = readDB();
        const newItem = {
            id: Date.now().toString(),
            name: name,
            category: category || 'Cá nhân',
            image: image || 'https://cdn-icons-png.flaticon.com/512/814/814513.png',
            checked: false 
        };
        db.items.push(newItem); 
        writeDB(db);            
    }
    res.redirect('/dashboard'); 
});


app.post('/items/delete/:id', (req, res) => {
    const itemId = req.params.id;
    const db = readDB();
    db.items = db.items.filter(item => item.id !== itemId);
    writeDB(db);
    res.redirect('/dashboard');
});


app.post('/items/toggle/:id', (req, res) => {
    const itemId = req.params.id;
    const db = readDB();
    
    
    const item = db.items.find(i => i.id === itemId);
    if (item) {
        item.checked = !item.checked;
        writeDB(db);
    }
    res.redirect('/dashboard');
});

module.exports = app;