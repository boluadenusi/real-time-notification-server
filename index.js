const express = require('express');
const { WebSocketServer } = require('ws');
const eventManager = require('./EventManager');
const app = express();
const port = process.env.PORT || 3000;
const subscriptions = new Map();

app.use(express.static('public'));
app.use(express.json());

app.post('/api/notify', (req, res) => {
    const {channel, message} = req.body;
    eventManager.emit('broadcast', {channel, message})
    res.json({success: true, message:"Notification sent"})
})

const server = app.listen(port, () => {
    console.log("Server is running on port");
});

const wss = new WebSocketServer({server});

wss.on('connection', (ws) => {
    console.log('Client connected');

    ws.on('message', (message) => {
        const data = JSON.parse(message);
        if (data.action === 'subscribe') {
            if (!subscriptions.has(data.channel)){
               subscriptions.set(data.channel, new Set());
            }
            subscriptions.get(data.channel).add(ws);
            console.log(`Client subscribed to ${data.channel}`);
        }
        else if (data.action === 'unsubscribeAll'){
            subscriptions.forEach((clientsSet, channelName) => {
                clientsSet.delete(ws);
                console.log(`Client unsubscribed from ${channelName}`);
            });
        }; 
    });


    ws.on('close', () => {
        subscriptions.forEach((channel) => {
            channel.delete(ws);
        })
        console.log('Client disconnected');
    });
});

eventManager.on('broadcast', (data) => {
    const channel = data.channel;
    const message = data.message;

    if(subscriptions.has(channel)){
        const clients = subscriptions.get(channel);
        
        for(const client of clients){
            if(client.readyState === 1){
                client.send(JSON.stringify({channel, message}));
            }
        }
    }
});
