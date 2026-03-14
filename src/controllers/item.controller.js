const itemService = require('../services/item.service');

const itemController = {
    
    renderDashboard: async (req, res) => {
        try {
            
            const items = await itemService.getAllItems();
            res.render('dashboard', { items });
        } catch (error) {
            res.status(500).send('Lỗi server');
        }
    },

   
    addItem: async (req, res) => {
        try {
            const { name, category } = req.body;
            await itemService.createItem({ name, category });
            res.redirect('/dashboard');
        } catch (error) {
            res.status(400).send('Dữ liệu không hợp lệ');
        }
    }
};

module.exports = itemController;