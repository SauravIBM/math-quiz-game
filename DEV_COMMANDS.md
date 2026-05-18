# Development Commands

## Important: Stop Existing Servers First

Before running the dev commands, make sure to **stop any existing servers** that might be using ports 3000 or 8080.

If you have `npm start` running, press `Ctrl+C` in that terminal to stop it first.

## Running Backend in Development Mode

To run the backend server with auto-reload (watches for file changes):

```bash
npm run dev:backend
```

This will start the backend API server on **http://localhost:3000** with automatic restart on file changes.

## Running Frontend in Development Mode

To run the frontend with a simple HTTP server:

```bash
npm run dev:frontend
```

This will start the frontend server on **http://localhost:8080** serving static files from the `frontend/` directory.

## Running Both Simultaneously

### Option 1: Two Separate Terminals (Recommended)

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend
```

### Option 2: Using the Original Dev Command

The original `npm run dev` command runs the backend only:
```bash
npm run dev
```

## Accessing the Application

- **Frontend:** http://localhost:8080
- **Backend API:** http://localhost:3000
- **API Documentation:** See `docs/API_DOCUMENTATION.md`

## Troubleshooting

### Error: EADDRINUSE (Port Already in Use)

If you see this error:
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:** Stop the existing server first:
1. Find the terminal running `npm start` or another server
2. Press `Ctrl+C` to stop it
3. Then run `npm run dev:backend`

Alternatively, you can find and kill the process:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

## Notes

- The backend uses Node.js `--watch` flag for automatic reloading
- The frontend server is a simple static file server
- Make sure both servers are running to use the full application
- The frontend makes API calls to the backend at `http://localhost:3000`