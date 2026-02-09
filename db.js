const mongoose = require('mongoose');

async function connectDB() {
    const uri = process.env.MONGO_URI;

    if (!uri) {
        throw new Error('❌ MONGO_URI no está definida');
    }

    await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    });

    console.log('✅ MongoDB conectado');
}

module.exports = { connectDB };
