const Item = require('../models/item.model');

class ItemService {
    
    async getAllItems(userId) {
        return await Item.find({ user: userId });
    }

    
    async createItem(itemData) {
        const item = new Item(itemData);
        return await item.save();
    }

    
    async togglePacked(itemId) {
        const item = await Item.findById(itemId);
        if (item) {
            item.isPacked = !item.isPacked;
            return await item.save();
        }
        return null;
    }
}

module.exports = new ItemService();