import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT || 5000;

// Start Express HTTP server
const server = app.listen(PORT, () => {
  console.log(`AuthCore backend server is running at http://localhost:${PORT}`);
});

// Handle server startup errors
server.on('error', (error) => {
  if (error.syscall !== 'listen') {
    throw error;
  }

  switch (error.code) {
    case 'EACCES':
      console.error(`Port ${PORT} requires elevated privileges.`);
      process.exit(1);
      break;
    case 'EADDRINUSE':
      console.error(`Port ${PORT} is already in use.`);
      process.exit(1);
      break;
    default:
      console.error(`Server startup error: ${error.message}`);
      process.exit(1);
  }
});
