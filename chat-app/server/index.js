
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

// In-memory messages
let messages = [];

// allowed users
const allowed = ['sriram','metta','rash'];

io.on('connection', (socket) => {
  console.log('socket connected', socket.id);

  socket.on('join', (username) => {
    if (!username) return;
    username = String(username).toLowerCase();
    if (!allowed.includes(username)) {
      socket.emit('errorMessage', 'User not allowed');
      return;
    }
    socket.username = username;
    // send history
    socket.emit('chatHistory', messages);
    io.emit('message', { user: 'system', text: `${username} joined the chat` });
  });

  socket.on('sendMessage', (text) => {
    if (!socket.username) return;
    const msg = { user: socket.username, text: String(text), time: new Date().toISOString() };
    messages.push(msg);
    // keep history manageable
    if (messages.length > 200) messages.shift();
    io.emit('message', msg);
  });

  socket.on('disconnect', () => {
    if (socket.username) io.emit('message', { user: 'system', text: `${socket.username} left the chat` });
  });
});

// Serve static frontend (built)
app.use(express.static(path.join(__dirname, 'client/dist')));

app.get('/api/health', (req, res) => res.json({ ok: true }));

// fallback to index.html for SPA routes
app.get('/*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/dist/index.html'));
});

const port = process.env.PORT || 8080;
server.listen(port, () => console.log('Server listening on', port));
