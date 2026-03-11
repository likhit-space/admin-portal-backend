import { config } from './config/env.js';
import { startServer } from './server.js';

const PORT = config.PORT;
startServer(PORT);
