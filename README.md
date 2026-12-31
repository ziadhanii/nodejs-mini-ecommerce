# nodejs-mini-ecommerce

An Express 5 + MongoDB API with JWT user registration and login, category CRUD, and localized API messages through i18next in six languages.

Early stage: the only resources are users (auth) and categories.

## Live demo

- Base URL: **https://nodejs-mini-ecommerce.vercel.app/api/v1**
- [`GET /health`](https://nodejs-mini-ecommerce.vercel.app/api/v1/health), [`GET /categories`](https://nodejs-mini-ecommerce.vercel.app/api/v1/categories)

Runs on Vercel's free Hobby plan as a serverless function (`api/index.js` re-exports the Express app, `vercel.json` routes every path to it and bundles `locales/`), with data in a free MongoDB Atlas M0 cluster. `index.js` only calls `app.listen` outside Vercel.


## Stack

- Node.js with ES modules
- Express 5
- MongoDB with Mongoose
- `bcrypt` for password hashing, `jsonwebtoken` for tokens
- `express-validator` for request validation
- `i18next` + `i18next-fs-backend` + `i18next-http-middleware` (`en`, `ar`, `de`, `es`, `hi`, `it`)
- `cors`, `morgan`, `dotenv`

## Structure

```text
index.js                  i18next setup, middleware, route mounts, Mongo connection
models/                   user.model.js, category.model.js
routes/                   auth.route.js (register, login), category.route.js (CRUD)
validators/               auth.validator.js + handleValidationErrors
helpers/                  jwt.js, mongoose-plugin.js, error-handling.js
locales/                  one JSON file per language
```

## Design notes

- `User` holds firstName, lastName, userName, email, password, role (`user` / `admin`), phone and address fields. A `pre('save')` hook hashes the password with bcrypt, and `comparePassword` is a model method used by login.
- A small schema plugin (`addCommonVirtuals`) adds an `id` virtual and makes `toJSON` drop `_id`, `__v` and `password`, so user documents can be returned directly.
- Login and register both return a JWT with `id`, `email`, `role`, `userName` and `phoneNumber`, valid for 7 days.
- i18next is initialised with the filesystem backend and the HTTP language-detector middleware, preloading `en` and `ar`. Validation messages and API messages are translation keys resolved per request through `req.t(...)`.
- Auth routes use express-validator arrays plus a shared `handleValidationErrors` middleware; category routes do their own inline checks.
- CORS is limited to `http://localhost:4200` with credentials and `Authorization` / `Accept-Language` headers allowed.

## Status

Working: `POST /auth/register`, `POST /auth/login`, `GET /health`, and the category endpoints (`GET /categories`, `GET /categories/:id`, `POST /categories`, `PUT /categories/:id`, `DELETE /categories/:id`).

Not built: products, carts, orders, user management, image uploads. `multer` and `express-jwt` are dependencies but nothing uses them, and **no route is protected**: category writes are public and the JWT is issued but never checked.

Known rough edges:

- In `auth.route.js` the register handler's catch block calls `handleRouteError(error, res)` with an undefined variable, so an error there throws instead of returning a 500.
- `API` must be set in `.env`; otherwise the routes mount under `undefined/...`.
- `locales/*.json` already contain keys for products and orders that no code uses yet.
- No automated tests.

## Run it

Requires Node.js and a running MongoDB instance.

```bash
npm install
```

`.env`:

```env
PORT=3000
API=/api/v1
CONNECT_STRING=mongodb://localhost:27017/ecommerce
SECRET=your_jwt_secret
```

```bash
npm run dev     # nodemon
npm start       # node index.js
```
