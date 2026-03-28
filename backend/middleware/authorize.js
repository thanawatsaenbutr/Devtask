const jwt = require("jsonwebtoken");
require("dotenv").config();

module.exports = async (req, res, next) => {
    try {
        // ดึง Token มาจาก Header ที่ชื่อ "token"
        const jwtToken = req.header("token");

        if (!jwtToken) {
            return res.status(403).json("คุณยังไม่ได้ล็อกอิน!");
        }

        // ตรวจสอบความถูกต้องของ Token
        const verify = jwt.verify(jwtToken, process.env.JWT_SECRET);
        
        // ถ้าผ่าน จะเอา ID ของ User ไปฝากไว้ที่ req.user เพื่อให้ API ลำดับถัดไปใช้งานต่อได้
        req.user = verify.user; 
        next();

    } catch (err) {
        res.status(401).json("Token ไม่ถูกต้อง หรือหมดอายุแล้ว");
    }
};