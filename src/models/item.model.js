const mongoose = require('mongoose');


const itemSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    category: { 
        type: String, 
        default: 'Chung' 
    },
    weight: { 
        type: Number, 
        default: 0 
    },
    packed: { 
        type: Boolean, 
        default: false 
    },
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    }
}, { 
    timestamps: true 
});

module.exports = mongoose.model('Item', itemSchema);