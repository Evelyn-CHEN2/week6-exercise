const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
const server = http.createServer(app);
const options = {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
};
const io = require('socket.io')(server,options);

// Set up a listener for new connections
io.on('connection', socket => {
    console.log('New client connected');

    // Listen for 'message' events from the client (listen)
    socket.on('message', data => {
        // Broadcast the message to all connected clients (talk)
        io.emit('message', data)
    })

    socket.on('disconnect', () => {
        io.emit('disconnect');
    })
})

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})