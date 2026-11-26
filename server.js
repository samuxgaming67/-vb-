const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: process.env.PORT || 8080 });

wss.on('connection', (ws) => {
    console.log('Client connesso');
    // Invia il messaggio di login (simula il protocollo)
    ws.send('InfoAcc||Login successful||{"Money":1000,"VipText":"vip"}');

    ws.on('message', (data) => {
        const msg = data.toString();
        if (msg.startsWith('GetData2')) {
            // Invia un server finto per testare la lista
            const payload = 'jobId123,FakeBrainrot,500000,og,120';
            ws.send(`GetData||Game01||${payload}`);
        }
    });

    // Heartbeat per tenere viva la connessione
    const interval = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) ws.send(`Ping||${Date.now()}`);
    }, 5000);
    ws.on('close', () => clearInterval(interval));
});
console.log('Server in ascolto');