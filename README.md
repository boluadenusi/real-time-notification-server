# Real-Time Notification Server

A lightweight, event-driven Node.js server that pushes live notifications to web clients using WebSockets. 

## 🎯 Project Overview
This project demonstrates a thorough understanding of Node.js's asynchronous, event-driven architecture. Instead of relying on traditional HTTP polling where the client constantly asks the server for updates, this server establishes a persistent **WebSocket** connection. 

When an update occurs, the server instantly **pushes** the data to all clients subscribed to that specific topic.

## 🏗️ Architecture & Decoupling
To ensure the codebase remains scalable and clean, the HTTP API logic is strictly decoupled from the WebSocket delivery logic using Node's built-in `EventEmitter`.

1. **The API (`express`)**: Acts as the entry point for external systems to trigger a notification via an HTTP POST request.
2. **The Event Manager (`EventEmitter`)**: Acts as an internal message bus (using the Singleton pattern). The API emits an event to this bus, meaning the API doesn't need to know anything about WebSockets.
3. **The WebSocket Server (`ws`)**: Listens to the internal Event Manager. When a message is broadcast, it routes the message to the appropriate WebSocket clients based on a Publish/Subscribe (Pub/Sub) Map.

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your machine.

### Installation
1. Clone the repository.
2. Open your terminal in the project directory.
3. Install the required dependencies:
   ```bash
   npm install express ws
   ```
4. Start the server:
   ```bash
   node index.js
   ```

## 🧪 How to Test the Server

### 1. The Client (Subscriber)
Open your web browser and navigate to `http://localhost:3000`. 
You will see the testing UI. By default, you are subscribed to the "alerts" channel, but you can click the buttons to subscribe to additional channels like "sports" or "gaming".

*(Keep this browser window open so you can see the updates arrive in real-time).*

### 2. The Trigger (Publisher)
To simulate an external system triggering a notification, you need to hit the `/api/notify` HTTP endpoint. 

Open a **new** terminal window and run the following command to send a message to the `alerts` channel:

```bash
curl -X POST http://localhost:3000/api/notify \
  -H "Content-Type: application/json" \
  -d '{"channel":"alerts", "message":"Emergency alert: Server maintenance in 5 minutes!"}'
```

To test the routing, try sending a message to the `sports` channel:
```bash
curl -X POST http://localhost:3000/api/notify \
  -H "Content-Type: application/json" \
  -d '{"channel":"sports", "message":"Goal! Team A scores."}'
```

Look back at your browser window—the messages will appear instantly without the page refreshing!
