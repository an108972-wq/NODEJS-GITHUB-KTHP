const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const dbPath = path.join(__dirname, '../database.json');


const readDB = () => {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
};


const writeDB = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
};


exports.registerUser = async (userData) => {
    const db = readDB();
    
    
    const isExist = db.users.find(u => u.username === userData.username || u.email === userData.email);
    if (isExist) {
        throw new Error('Tài khoản hoặc email này đã có người đăng ký!');
    }

    
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    
    const newUser = {
        _id: Date.now().toString(), 
        username: userData.username,
        email: userData.email,
        password: hashedPassword
    };

    
    db.users.push(newUser);
    writeDB(db);

    return newUser;
};


exports.loginUser = async (username, password) => {
    const db = readDB();

   
    const user = db.users.find(u => u.username === username);
    if (!user) {
        throw new Error('Không tìm thấy tài khoản này!');
    }

    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error('Mật khẩu không chính xác!');
    }

    
    const token = jwt.sign(
        { _id: user._id }, 
        process.env.JWT_SECRET || 'BiMatCuaTravelMate123', 
        { expiresIn: '1d' }
    );

    return { user, token };
};