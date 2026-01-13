// 测试代理配置是否正确
const fs = require('fs');
const path = require('path');

// 读取 vue.config.js 文件
const configPath = path.join(__dirname, 'vue.config.js');
const configContent = fs.readFileSync(configPath, 'utf8');

console.log('=== vue.config.js 配置内容 ===');
console.log(configContent);

// 提取代理配置
const proxyMatch = configContent.match(/proxy:\s*{[\s\S]*?}/g);
if (proxyMatch) {
  console.log('\n=== 代理配置 ===');
  console.log(proxyMatch[0]);
}

console.log('\n=== 当前目录 ===');
console.log(__dirname);
