const express = require("express");
const mysql = require("mysql2");

const app = express();
const PORT = 5000;

const db = mysql.createPool({
    host: "database",
    user: "root",
    password: "rootpassword",
    database: "appdb",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

app.get("/", (req, res) => {
    res.send("Backend is running successfully!");
});

app.get("/db", (req, res) => {
    db.query("SELECT 1", (err, results) => {
        if (err) {
            console.error("Database error:", err.message);
            return res.status(500).send(
                "Database connection failed: " + err.message
            );
        }

        res.send("Backend connected to MySQL successfully!");
    });
});

app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});
