// 检查服务器端口状态
const net = require('net');

const checkPort = (port) => {
  return new Promise((resolve, reject) => {
    const server = net.createServer()
      .once('error', (err) => {
        if (err.code === 'EADDRINUSE') {
          resolve(false); // 端口已被占用
        } else {
          reject(err);
        }
      })
      .once('listening', () => {
        server.close();
        resolve(true); // 端口可用
      })
      .listen(port);
  });
};

const runPortCheck = async () => {
  try {
    console.log('=== 端口检查 ===');
    const portAvailable = await checkPort(3000);
    if (portAvailable) {
      console.log('端口 3000 可用');
    } else {
      console.log('端口 3000 已被占用');
    }
    
    // 尝试检查是否有其他服务在运行
    const checkOtherPort = async (port) => {
      const socket = net.createConnection({ port, host: 'localhost' }, () => {
        console.log(`端口 ${port} 有服务在运行`);
        socket.end();
      });
      
      socket.on('error', () => {
        // console.log(`端口 ${port} 没有服务在运行`);
      });
    };
    
    // 检查常见端口
    await Promise.all([
      checkOtherPort(3000),
      checkOtherPort(8000),
      checkOtherPort(8080),
      checkOtherPort(8888)
    ]);
  } catch (error) {
    console.error('端口检查失败:', error.message);
  }
};

runPortCheck();
