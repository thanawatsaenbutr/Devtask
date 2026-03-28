const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // ให้ Express อ่านข้อมูลแบบ JSON ได้

const pool = require("./db"); // ดึงตัวเชื่อมต่อ Database มาใช้
const bcrypt = require("bcrypt"); // สำหรับเข้ารหัสผ่าน
const jwtGenerator = require("./utils/jwtGenerator");

// ----------------------------------------
// ROUTES: AUTHENTICATION (Register & Login)
// ----------------------------------------

// 1. REGISTER (สมัครสมาชิก)
app.post("/auth/register", async (req, res) => {
    try {
        const { username, password } = req.body;

        // เช็คว่ามี Username นี้ในระบบหรือยัง
        const user = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
        if (user.rows.length > 0) {
            return res.status(401).json("Username นี้มีคนใช้แล้วครับ!");
        }

        // เข้ารหัสผ่าน (Salt & Hash)
        const saltRound = 10;
        const salt = await bcrypt.genSalt(saltRound);
        const bcryptPassword = await bcrypt.hash(password, salt);

        // บันทึก User ใหม่ลง Database
        const newUser = await pool.query(
            "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING *",
            [username, bcryptPassword]
        );

        // ออก Token ให้เลยเมื่อสมัครเสร็จ
        const token = jwtGenerator(newUser.rows[0].id);
        res.json({ token });

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// 2. LOGIN (เข้าสู่ระบบ)
app.post("/auth/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        // หา User ใน Database
        const user = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
        if (user.rows.length === 0) {
            return res.status(401).json("Username หรือ Password ไม่ถูกต้อง!");
        }

        // เช็คว่า Password ตรงกับที่เข้ารหัสไว้ไหม
        const validPassword = await bcrypt.compare(password, user.rows[0].password);
        if (!validPassword) {
            return res.status(401).json("Username หรือ Password ไม่ถูกต้อง!");
        }

        // ออก Token
        const token = jwtGenerator(user.rows[0].id);
        res.json({ token });

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});
// Test Route
app.get('/', (req, res) => {
    res.send('DevTask Backend is running!');
});

// Start Server
const PORT = process.env.PORT || 5000;
const authorize = require("./middleware/authorize");

// ----------------------------------------
// ROUTES: TASKS (CRUD)
// ----------------------------------------

// CREATE: เพิ่ม Task ใหม่
app.post("/tasks", authorize, async (req, res) => {
    try {
        const { title } = req.body;
        // ใช้ req.user.id ที่ได้จาก Token เพื่อระบุว่าใครเป็นเจ้าของงาน
        const newTask = await pool.query(
            "INSERT INTO tasks (user_id, title) VALUES ($1, $2) RETURNING *",
            [req.user.id, title]
        );
        res.json(newTask.rows[0]);
    } catch (err) {
        console.error(err.message);
    }
});

// READ: ดึงรายการ Task ทั้งหมดของ User ที่ล็อกอินอยู่ (User A จะไม่เห็นของ B)
app.get("/tasks", authorize, async (req, res) => {
    try {
        const userTasks = await pool.query(
            "SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC",
            [req.user.id]
        );
        res.json(userTasks.rows);
    } catch (err) {
        console.error(err.message);
    }
});

// UPDATE: แก้ไขสถานะเสร็จแล้ว หรือเปลี่ยนชื่อ Task
app.put("/tasks/:id", authorize, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, is_completed } = req.body;
        
        // ต้องเช็คทั้ง id ของ task และ user_id เพื่อป้องกันการไปแก้ข้อมูลของคนอื่น
        const updateTask = await pool.query(
            "UPDATE tasks SET title = $1, is_completed = $2 WHERE id = $3 AND user_id = $4 RETURNING *",
            [title, is_completed, id, req.user.id]
        );
        
        if(updateTask.rows.length === 0) return res.json("ไม่พบ Task หรือคุณไม่มีสิทธิ์แก้ไข");
        res.json("อัปเดต Task สำเร็จ!");
    } catch (err) {
        console.error(err.message);
    }
});

// DELETE: ลบ Task
app.delete("/tasks/:id", authorize, async (req, res) => {
    try {
        const { id } = req.params;
        const deleteTask = await pool.query(
            "DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *",
            [id, req.user.id]
        );

        if(deleteTask.rows.length === 0) return res.json("ไม่พบ Task หรือคุณไม่มีสิทธิ์ลบ");
        res.json("ลบ Task สำเร็จ!");
    } catch (err) {
        console.error(err.message);
    }
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});