const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config(); 

const app = express();

app.use(express.json());

const dbUri = process.env.MONGO_URI || process.env.DB_URL;
mongoose.connect(dbUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("✅ Database connected successfully"))
.catch(err => console.error("❌ Database connection error:", err));

app.get('/', (req, res) => {
    res.send('🚀 Focus Flow Backend is running!');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
});
