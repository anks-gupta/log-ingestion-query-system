const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const logsRouter = require('./routes/logs');
const { createLog: createLogController } = require('./controllers/logController');

const app = express();
app.use(cors());
app.use(express.json());

// attach GET route normally
app.use('/logs', logsRouter);

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

io.on('connection', (socket) => {
  console.log('websocket client connected', socket.id);
});

// override POST /logs to use io
app.post('/logs', async (req, res) => {
  return createLogController(req, res, io);
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Log backend listening on port ${PORT}`);
});
