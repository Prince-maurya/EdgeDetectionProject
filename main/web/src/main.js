const canvas = document.getElementById('frameCanvas');
const ctx = canvas.getContext('2d');
const fpsSpan = document.getElementById('fps');
const resSpan = document.getElementById('resolution');
const fileInput = document.getElementById('fileInput');
const useSampleBtn = document.getElementById('useSample');
const logEl = document.getElementById('log');
const connectWSBtn = document.getElementById('connectWS');
const disconnectWSBtn = document.getElementById('disconnectWS');

let lastFrameTime = performance.now();
let fps = 0;
let ws = null;

function log(msg) {
  const p = document.createElement('div');
  p.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
  logEl.prepend(p);
}

function resizeCanvasTo(w, h) {
  canvas.width = w;
  canvas.height = h;
  canvas.style.height = Math.min(600, h * (canvas.clientWidth / w)) + 'px';
}

function drawImageToCanvas(img) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
}

function updateFps() {
  const now = performance.now();
  const delta = (now - lastFrameTime) / 1000;
  lastFrameTime = now;
  const instantFps = 1 / Math.max(delta, 1e-6);
  fps = fps * 0.8 + instantFps * 0.2;
  fpsSpan.textContent = `FPS: ${Math.round(fps)}`;
}

async function handleBase64Image(dataUrl) {
  const img = new Image();
  img.onload = () => {
    resizeCanvasTo(img.width, img.height);
    drawImageToCanvas(img);
    resSpan.textContent = `Resolution: ${img.width}×${img.height}`;
    updateFps();
  };
  img.onerror = () => log('Failed to load image');
  img.src = dataUrl;
}

fileInput.addEventListener('change', async () => {
  const f = fileInput.files?.[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = () => handleBase64Image(reader.result);
  reader.readAsDataURL(f);
});

useSampleBtn.addEventListener('click', () => {
  fetch('https://via.placeholder.com/640x360.png?text=Processed+Frame')
    .then(r => r.blob())
    .then(blob => new Promise(resolve => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result);
      fr.readAsDataURL(blob);
    }))
    .then(dataUrl => handleBase64Image(dataUrl));
});

connectWSBtn.addEventListener('click', () => {
  if (ws) return;
  // Example test WebSocket server URL (you can change)
  const url = 'ws://invalid'; 
  ws = new WebSocket(url);
  ws.onopen = () => { log('WebSocket connected'); connectWSBtn.disabled = true; disconnectWSBtn.disabled = false; };
  ws.onmessage = ev => {
    // Expecting either raw data URL or JSON {type:'frame', data: 'data:image/png;...'}
    try {
      const obj = JSON.parse(ev.data);
      if (obj.type === 'frame' && obj.data) handleBase64Image(obj.data);
    } catch {
      handleBase64Image(ev.data);
    }
  };
  ws.onclose = () => { log('WebSocket closed'); connectWSBtn.disabled = false; disconnectWSBtn.disabled = true; ws = null; };
  ws.onerror = (e) => { log('WebSocket error'); console.error(e); };
});

disconnectWSBtn.addEventListener('click', () => { if (ws) ws.close(); });

log('Viewer ready. Use "Use Sample Image" or upload a processed frame.');
