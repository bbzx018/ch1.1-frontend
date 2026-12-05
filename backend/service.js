const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const logsDir = path.join(__dirname, 'logs');
const accessLogPath = path.join(logsDir, 'access.log');

fs.mkdirSync(logsDir, { recursive: true });

app.use((req, res, next) => {
  const line = `${new Date().toISOString()} ${req.method} ${req.url}\n`;
  fs.appendFile(accessLogPath, line, () => {});
  next();
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/demo', (req, res) => {
  res.json({
    git: {
      title: 'Advanced Git Workflow',
      detail: 'ใช้ feature branch และตรวจการเปลี่ยนแปลงผ่าน Pull Request เพิ่ม: วรพล จำปาโชค',
    },
    docker: {
      title: 'Advanced Docker',
      detail: 'ใช้ healthcheck, network และ volume เพื่อรันหลายบริการด้วย Compose: 6704101367',
    },
  });
});

app.listen(PORT, () => {
  console.log(`Express API listening on http://localhost:${PORT}`);
});
