const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    budget: {
        type: Number,
        required: true,
        min: 0
    },
    color: {
        type: String,
        required: true,
        validate: {
            validator: function(v) {
                return /^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/.test(v);
            },
            message: '{VALUE} is not a valid hex color code'
        }
    }
}, {
    collection: 'budget'
});

module.exports = mongoose.model('Budget', budgetSchema);
