const { spawn } = require('child_process');
const http = require('http');
const os = require('os');

// Helper to get local IP address
function getLocalIp() {
  const interfaces = os.networkInterfaces();
  for (const interfaceName in interfaces) {
    for (const iface of interfaces[interfaceName]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        if (iface.address.startsWith('192.168.') || iface.address.startsWith('10.') || iface.address.startsWith('172.')) {
          if (!iface.address.startsWith('192.168.56.')) {
            return iface.address;
          }
        }
      }
    }
  }
  for (const interfaceName in interfaces) {
    for (const iface of interfaces[interfaceName]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

const localIp = getLocalIp();

// Start PeerJS Server
console.log('Starting PeerJS signaling server on port 9000...');
const peerProcess = spawn('npx', ['peerjs', '--port', '9000', '--path', '/', '--allow_discovery'], {
  shell: true,
  stdio: 'pipe'
});

peerProcess.stdout.on('data', (data) => {
  process.stdout.write(data);
});

peerProcess.stderr.on('data', (data) => {
  const output = data.toString();
  if (output.includes('EADDRINUSE')) {
    console.log('\n\x1b[33m%s\x1b[0m', '⚠️  Port 9000 is already in use. Assuming a background PeerJS server is already running.');
  } else {
    process.stderr.write(data);
  }
});

// Serve peerjs-config.js so every browser always uses the network IP for signaling
const configServer = http.createServer((req, res) => {
  if (req.url === '/peerjs-config.js') {
    res.writeHead(200, { 'Content-Type': 'application/javascript', 'Access-Control-Allow-Origin': '*' });
    res.end(`window.PEERJS_HOST = "${localIp}"; window.PEERJS_PORT = 9000;`);
  } else {
    res.writeHead(404);
    res.end();
  }
});
configServer.listen(9001, '0.0.0.0', () => {
  // silent
});

// Start Vite Server
console.log('Starting Vite server...\n');
const viteProcess = spawn('npx', ['vite', '--host'], {
  shell: true,
  stdio: ['inherit', 'pipe', 'inherit']
});

let printedBanner = false;

viteProcess.stdout.on('data', (data) => {
  const output = data.toString();
  process.stdout.write(data);

  if (!printedBanner) {
    // Strip ANSI escape codes to ensure clean regex matching
    const cleanOutput = output.replace(/\u001b\[[0-9;]*[a-zA-Z]/g, '');
    // Detect Vite local URL and port
    const match = cleanOutput.match(/(?:localhost|127\.0\.0\.1):(\d+)/i);
    if (match) {
      const port = match[1];
      printedBanner = true;
      
      console.log('\n\x1b[36m%s\x1b[0m', '==================================================================');
      console.log('\x1b[36m%s\x1b[0m', '   🎮   PICO PARK CLONE LOCAL MULTIPLAYER STARTED   🎮');
      console.log('\x1b[36m%s\x1b[0m', '==================================================================');
      console.log('\x1b[33m%s\x1b[0m', `  ⚠️  CRITICAL FOR MULTIPLAYER: Host MUST use the Network IP link!`);
      console.log('\x1b[32m%s\x1b[0m', `  👉 Link 1 (Host - Open first on host laptop):`);
      console.log('\x1b[32m%s\x1b[0m', `     http://${localIp}:${port}/game.html?host=true\n`);
      console.log('\x1b[35m%s\x1b[0m', `  👉 Link 2 (Player Join Link - Share with other laptops):`);
      console.log('\x1b[35m%s\x1b[0m', `     http://${localIp}:${port}/\n`);
      console.log('\x1b[36m%s\x1b[0m', `  👉 Signaling Server: http://${localIp}:9000/`);
      console.log('\x1b[36m%s\x1b[0m', '==================================================================\n');
    }
  }
});

// Handle termination gracefully
const cleanup = () => {
  console.log('\nStopping servers...');
  peerProcess.kill();
  viteProcess.kill();
  process.exit();
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
