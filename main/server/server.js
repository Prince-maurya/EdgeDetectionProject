import { WebSocketServer } from 'ws';
import fs from 'fs';

const wss = new WebSocketServer({ port: 8081 });
console.log('✅ WebSocket server running on ws://localhost:8081');

wss.on('connection', ws => {
  console.log('Client connected');
  ws.send(JSON.stringify({ type: 'log', data: 'Connected to test server' }));

  // Send a sample frame every 2 seconds
  setInterval(() => {
    const imgBase64 = fs.readFileSync('./web/sample.png', { encoding: 'base64' });
    ws.send(JSON.stringify({
      type: 'frame',
      data: `data:image/png;base64,${imgBase64}`
    }));
  }, 2000);

  ws.on('close', () => console.log('Client disconnected'));
});
