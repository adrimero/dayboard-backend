const mongoose = require('mongoose');

const StateSchema = new mongoose.Schema(
    {
        data: {
            type: Object,
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('State', StateSchema);
