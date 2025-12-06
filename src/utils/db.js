const { MongoClient } = require('mongodb');

let db;

async function connectToDb() {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();

    db = client.db('cse341');

    await db.collection('users').createIndex(
        { email: 1 },
        { unique: true }
    );

    console.log('✅ Connected to MongoDB - taskmasterpro');
}

function getDb() {
    if (!db) {
        throw new Error('Database not initialized');
    }
    return db;
}

module.exports = { connectToDb, getDb };
