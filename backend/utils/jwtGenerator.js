const jwt = require("jsonwebtoken");
require("dotenv").config();

function jwtGenerator(user_id) {
    const payload = {
        user: { id: user_id } // เก็บ ID ของ User ไว้ใน Token
    };

    // สร้าง Token โดยใช้ Secret Key ที่เราตั้งไว้ใน .env (มีอายุ 1 ชั่วโมง)
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1hr" });
}

module.exports = jwtGenerator;