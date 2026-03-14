const authService = require('../services/auth.service');

exports.register = async (req, res) => {
    try {
        
        const { username, email, password } = req.body;

       
        if (!password) {
            return res.status(400).json({ message: "Vui lòng nhập mật khẩu!" });
        }

        await authService.registerUser({ username, email, password });

        
        res.redirect('/login');
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const result = await authService.loginUser(username, password);

        res.redirect('/dashboard');
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};