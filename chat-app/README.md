Chat App (family-temple chat)
- Simple broadcast chat with 3 allowed users: sriram, metta, rash
- No passwords: user simply types one of the allowed usernames to join
- Backend: Express + Socket.IO (serves built frontend and websocket)
- Frontend: React + Vite + socket.io-client
- Deploy: Use Dockerfile (Cloud Run / Cloud Build) or run locally

Local dev (optional):
- Frontend dev: cd client && npm install && npm run dev
- Build & serve: cd client && npm install && npm run build && cd ../server && npm install && node index.js
- Docker: docker build -t chat-app . && docker run -p 8080:8080 chat-app
