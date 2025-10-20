const WebSocket = require('ws');
const http = require('http');

// Create HTTP server
const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/notify') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        console.log('📢 Received notify:', data);

        // Broadcast to all WebSocket clients
        wss.clients.forEach(client => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(data));
          }
        });

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true }));
      } catch (err) {
        console.error('❌ Invalid JSON in notify request:', err.message);
        res.writeHead(400);
        res.end("Invalid JSON");
      }
    });
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

// Create WebSocket server that uses same HTTP server
const wss = new WebSocket.Server({ server });
wss.on('connection', ws => {
  console.log('✅ New WebSocket client connected');

  ws.on('close', () => console.log('❌ WebSocket client disconnected'));
});

server.listen(4000, () => {
  console.log('🚀 WebSocket & Notify server running on https://www.shopynits.shop:4000');
console.log('👉 WebSocket endpoint: wss://www.shopynits.shop:4000');
console.log('👉 Notify API endpoint: https://www.shopynits.shop:4000/notify');

});
