const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Temporary data storage
let members = [];

app.post('/api/membership', (req, res) => {
    const { name, email, plan } = req.body;
    members.push({ name, email, plan, date: new Date() });
    console.log(`New Member Joined: ${name} (${plan})`);
    res.status(200).json({ message: "Welcome to the Iron Family!" });
});

app.post('/api/contact', (req, res) => {
    console.log("New Inquiry:", req.body);
    res.status(200).json({ message: "Message received. We'll call you soon!" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server sprinting on port ${PORT}`));