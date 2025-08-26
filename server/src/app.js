const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;  // 与前端区分端口

// 中间件
app.use(cors());  // 解决跨域[1](@ref)
app.use(express.json());  // 解析JSON请求体

// 示例路由
app.get('/api/data', (req, res) => {
  res.json({ message: "Hello from Express!" });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});