import http from 'node:http';
import path from 'node:path';

import express from 'express';
import { Server } from 'socket.io';

async function main() {
    const PORT = process.env.PORT ?? 8000;
    
    const app = express();
    const server = http.createServer(app);
    
    const io = new Server();
    io.attach(server);

    // Socket IO Handlers
    io.on('connection', (socket) => {
        console.log(`Socket connected: ${socket.id}`);
        socket.on('client:checkbox:changed', (data) => {
            console.log(`[Socket:${socket.id}]:client:checkbox:changed`, data);
            io.emit('server:checkbox:change', data)
        })
    })
    
    // Express Handlers
    app.use(express.static(path.resolve('./public')))

    app.get('/health', (req, res) => res.json({healthy: true}))

    server.listen(PORT, () => {
        console.log(`Server is running on port http://localhost:${PORT}`);
    })
}

main()