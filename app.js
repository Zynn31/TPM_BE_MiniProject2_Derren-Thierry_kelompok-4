import express from 'express';
import cors from 'cors';
import routes from './src/routes/index.js';
import { notFound, errorHandler } from './src/middlewares/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

export default app;