const WebSocket = require('ws');
const http = require('http');

// Server HTTP per ricevere i dati dallo scanner
const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/ingest') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                // data formato: { jobId: "xxx", best: "Nome", money: 500000, tier: "og" }
                const payload = `${data.jobId},${data.best},${data.money},${data.tier},120`;
                
                // Invia a tutti i client WebSocket connessi
                wss.clients.forEach(client => {
                    if (client.readyState === WebSocket.OPEN) {
                        client.send(`GetData||Game01||${payload}`);
                    }
                });
                console.log('[INGEST] Ricevuto:', data);
                res.writeHead(200); res.end('OK');
            } catch (e) {
                res.writeHead(400); res.end('Bad Request');
            }
        });
    } else {
        res.writeHead(404); res.end();
    }
});

const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
    console.log('Client notifier connesso');
    ws.send('InfoAcc||Login successful||{"Money":1000,"VipText":"vip"}');
    ws.on('message', (data) => {
        if (data.toString().startsWith('GetData2')) {
            // Non facciamo nulla, aspettiamo che lo scanner mandi i dati
        }
    });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => console.log(`Server in ascolto su porta ${PORT}`));
