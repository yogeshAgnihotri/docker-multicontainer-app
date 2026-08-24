const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send(`
        <h1>Frontend Application</h1>
        <p>Frontend container is running successfully!</p>
        <p>Backend is available at port 5000.</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Frontend running on port ${PORT}`);
});
