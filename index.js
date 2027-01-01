import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import i18next from 'i18next';
import Backend from 'i18next-fs-backend';
import middleware from 'i18next-http-middleware';
import cors from 'cors';
import path from 'path';
import { readFileSync } from 'node:fs';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';

import categoryRoute from './routes/category.route.js';
import authRoute from "./routes/auth.route.js";

dotenv.config();

i18next
  .use(Backend)
  .use(middleware.LanguageDetector)
  .init({
    fallbackLng: 'en',
    preload: ['en', 'ar'],
    backend: {
      loadPath: path.join('locales', '{{lng}}.json'),
    },
  });

const app = express();

app.use(express.json());

app.use(morgan('dev'));

app.use(middleware.handle(i18next));

app.use(
  cors({
    origin: ['http://localhost:4200'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true,
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'Accept-Language',
    ],
  })
);

const port = process.env.PORT || 3000;
const api = process.env.API;

app.use(`${api}/categories`, categoryRoute);
app.use(`${api}/auth`, authRoute);


// Swagger UI: the live link opens here so a visitor sees every endpoint immediately.
const openapi = JSON.parse(readFileSync(new URL('./openapi.json', import.meta.url)));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapi));
app.get('/', (req, res) => res.redirect('/docs'));

app.get(`${api}/health`, (req, res) => {
  res.status(200).json({
    success: true,
    message: req.t('validationFailed'),
  });
});

mongoose
  .connect(process.env.CONNECT_STRING)
  .then(() => console.log("Connected to Mongo DB Successfully"))
  .catch((err) => console.log(err))

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
  })
}

export default app;