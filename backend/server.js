const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

// สร้าง app ก่อน!
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// สร้างโฟลเดอร์ logs ถ้ายังไม่มี
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

// ===================== ROUTES =====================

// Root API
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Student Information API',
    endpoints: {
      demo: '/api/demo',
      health: '/health'
    }
  });
});

// 🔥 ตัวนี้แหละที่เธออยากได้
app.get('/api/demo', (req, res) => {
  const logMessage = `Request at ${new Date().toISOString()}: ${req.ip}\n`;

  fs.appendFileSync(path.join(logsDir, 'access.log'), logMessage);

  res.json({
    git: {
      title: 'Advanced Git Workflow',
      detail: 'ใช้ Pull Request, Code Review และ Merge อย่างเป็นระบบ'
    },
    docker: {
      title: 'Advanced Docker',
      detail: 'ใช้ Docker Compose เพื่อรันหลาย Service พร้อมกัน'
    }
  });
});

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Start server (อันนี้ต้องอยู่ล่างสุด!)
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
