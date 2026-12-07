# nodejs-mini-ecommerce

A mini e-commerce backend REST API built with Node.js, Express 5, and MongoDB (Mongoose). It provides JWT-based user authentication, category CRUD endpoints, request validation, and multi-language localization support.

## Technologies Used

- **Node.js** (ES Modules)
- **Express 5** (`express`) — Web framework and routing
- **MongoDB & Mongoose** (`mongoose`) — Database and schema modeling
- **Authentication & Security** — `jsonwebtoken`, `bcrypt`, `express-jwt`, `cors`
- **Validation** — `express-validator`
- **Internationalization (i18n)** — `i18next`, `i18next-fs-backend`, `i18next-http-middleware` (`ar`, `de`, `en`, `es`, `hi`, `it`)
- **Utilities & Middleware** — `dotenv`, `morgan`, `multer`
- **Development** — `nodemon`

## Project Structure

```text
├── helpers/
│   ├── error-handling.js    # Route error response helper
│   ├── jwt.js               # JWT token generation
│   └── mongoose-plugin.js   # Common virtuals and JSON transform plugin
├── locales/                 # Translation files (ar, de, en, es, hi, it)
├── models/
│   ├── category.model.js    # Category Mongoose schema
│   └── user.model.js        # User Mongoose schema & password hashing
├── routes/
│   ├── auth.route.js        # /auth/register and /auth/login endpoints
│   └── category.route.js    # /categories CRUD endpoints
├── validators/
│   └── auth.validator.js    # Registration and login validation rules
├── index.js                 # Application entry point and server setup
└── package.json
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Create a `.env` file in the project root:

   ```env
   PORT=3000
   API=/api/v1
   CONNECT_STRING=mongodb://localhost:27017/ecommerce
   SECRET=your_jwt_secret
   ```

3. **Run the server**

   ```bash
   # Development (with nodemon)
   npm run dev

   # Production
   npm start
   ```

## API Endpoints

- `GET <API>/health` — Health check endpoint
- `POST <API>/auth/register` — Register a new user
- `POST <API>/auth/login` — Authenticate a user and return a JWT
- `GET <API>/categories` — Retrieve all categories
- `GET <API>/categories/:id` — Retrieve a category by ID
- `POST <API>/categories` — Create a new category
- `PUT <API>/categories/:id` — Update a category by ID
- `DELETE <API>/categories/:id` — Delete a category by ID
