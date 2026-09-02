# Full-Stack Ecommerce

A full-stack fashion ecommerce application built with React and Vite on the frontend and Express, MongoDB, and Cloudinary on the backend. The project currently includes a responsive storefront experience with static product data, a local cart, authentication screens, and the first version of the user API. The remaining work is planned across the next two weeks below.

## Project Status

### Working today

- React/Vite storefront with home, collection, product, about, contact, cart, login, place-order, and orders pages
- Responsive navigation, search UI, product listings, featured products, related products, policy content, newsletter UI, and footer
- Product data and product images loaded from `frontend/src/assets`
- Add-to-cart, quantity updates, size selection, cart count, cart totals, delivery fee, and cart persistence in browser `localStorage`
- Toast notifications for storefront actions
- Express server with CORS and JSON middleware
- MongoDB connection and Cloudinary configuration bootstrapping
- User registration and login APIs using bcrypt password hashing and JWT tokens
- Placeholder admin login endpoint

### Still to complete

- Connect the React login form to the user API and persist authentication state
- Move products from local assets to a database-backed product API
- Add admin authentication, product management, image uploads, and inventory controls
- Persist carts for authenticated users
- Add order models, order creation, order history, and admin order management
- Connect Stripe and Razorpay checkout flows and verify payment webhooks
- Add validation, authorization middleware, automated tests, and production deployment configuration

## Planned Two-Week Delivery

The schedule assumes approximately fourteen working days. Each day should finish with a testable increment and a short review of the acceptance criteria.

| Day | Focus | Deliverable | Acceptance criteria |
| --- | --- | --- | --- |
| 1 | Project foundation | API conventions, environment validation, error response format | Both apps start from documented commands; missing required production configuration is reported clearly |
| 2 | Product backend | Product schema, controller, routes, and seed data | Products can be created, listed, filtered, and fetched by ID |
| 3 | Frontend data integration | Replace static product loading with API loading states | Collection, home, product, and related-product views use backend data and handle loading/errors |
| 4 | Authentication | Connect register/login, JWT middleware, logout, and auth context | A user can register, sign in, remain signed in after refresh, and access protected requests |
| 5 | Cart persistence | User cart endpoints and frontend synchronization | Guest carts remain local; signed-in carts load and save to the API without losing items |
| 6 | Admin foundation | Admin role, protected admin middleware, admin login | Non-admin users cannot access admin endpoints |
| 7 | Product administration | Admin product CRUD, Cloudinary image upload, inventory fields | Admin can manage products and changes appear in the storefront |
| 8 | Orders | Order schema, create-order endpoint, order listing, status updates | A validated order records customer, items, totals, address, payment method, and status |
| 9 | Checkout | Stripe and Razorpay payment creation | Payment attempts use server-calculated totals and never trust client prices |
| 10 | Payment verification | Webhook/signature verification and failure handling | Paid orders are marked paid only after provider verification; duplicate events are safe |
| 11 | Order UX | Place-order confirmation, orders page, admin order view | Customers can see order status and admins can update fulfillment status |
| 12 | Quality and accessibility | Form validation, responsive review, keyboard and screen-reader pass | Core flows work on mobile and desktop with useful labels and error messages |
| 13 | Testing and hardening | API tests, component/flow tests, security review | Critical auth, cart, order, and payment paths have repeatable checks |
| 14 | Release | Production build, deployment, documentation, final regression pass | A clean environment can deploy both services and complete a test purchase end to end |

## Technology Stack

### Frontend

- React 19
- Vite
- React Router
- Tailwind CSS 4 with the Vite plugin
- React Toastify
- ESLint

### Backend

- Node.js with ECMAScript modules
- Express 5
- MongoDB with Mongoose
- JWT authentication
- bcrypt password hashing
- Cloudinary media storage
- Multer for multipart uploads
- Stripe and Razorpay payment SDKs
- CORS and dotenv

## Repository Structure

```text
.
├── backend/
│   ├── config/              # MongoDB and Cloudinary setup
│   ├── controllers/         # Request handlers
│   ├── models/              # Mongoose schemas
│   ├── routes/              # Express route definitions
│   ├── server.js            # API entry point
│   └── package.json
├── frontend/
│   ├── public/              # Public static files
│   ├── src/
│   │   ├── assets/          # Product and UI assets
│   │   ├── components/      # Reusable storefront components
│   │   ├── context/         # Shared shop state
│   │   ├── pages/            # Route-level views
│   │   ├── App.jsx          # Application routes and shell
│   │   └── index.css
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js 18 or newer
- npm 9 or newer
- A MongoDB database, local or hosted
- Cloudinary account for the planned product-image workflow
- Stripe and Razorpay accounts for the planned payment workflow

## Installation

Clone the repository and install dependencies independently for each application:

```bash
git clone <repository-url>
cd Full-Stack-Ecommerce

cd backend
npm install

cd ../frontend
npm install
```

## Environment Variables

Create `backend/.env`. Do not commit this file or place secrets in the frontend environment.

```env
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/full-stack-ecommerce
JWT_SECRET=replace-with-a-long-random-secret
CLOUDINARY_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_SECRET_KEY=your-cloudinary-api-secret
STRIPE_SECRET_KEY=your-stripe-secret-key
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
```

Only variables currently read by the backend are `PORT`, `MONGODB_URI`, `JWT_SECRET`, `CLOUDINARY_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_SECRET_KEY`. Stripe and Razorpay variables are included for the scheduled checkout work and should be added when those integrations are implemented.

## Running Locally

Run the backend in one terminal:

```bash
cd backend
npm run server
```

Run the frontend in another terminal:

```bash
cd frontend
npm run dev
```

The Vite development server prints its local URL, normally `http://localhost:5173`. The API listens on `http://localhost:4000` unless `PORT` is changed.

## Available Commands

### Frontend

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

### Backend

| Command | Purpose |
| --- | --- |
| `npm start` | Start the API with Node.js |
| `npm run server` | Start the API with Nodemon during development |

## Frontend Routes

| Route | Purpose |
| --- | --- |
| `/` | Home page with hero, latest collection, best sellers, policy, and newsletter sections |
| `/collection` | Product collection and search/filter experience |
| `/product/:productId` | Product details, images, size selection, and related products |
| `/cart` | Cart contents, quantity editing, and totals |
| `/login` | Sign-up and login UI; API connection is planned |
| `/place-order` | Delivery details and payment method selection UI |
| `/orders` | Customer order view; backend integration is planned |
| `/about` | About the store |
| `/contact` | Contact information and form content |

## Current API

Base URL: `http://localhost:4000`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/` | Health response: `API is Working` |
| `POST` | `/api/user/register` | Create a user and return a JWT on success |
| `POST` | `/api/user/login` | Validate credentials and return a JWT on success |
| `POST` | `/api/user/admin` | Current placeholder admin-login response |

Example registration request:

```bash
curl -X POST http://localhost:4000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

The user model stores `name`, unique `email`, a hashed `password`, and `cartData`. Passwords must be at least eight characters during registration. JWT and API error handling should be standardized before production release.

## Application Data Flow

1. The frontend starts with product data exported from `frontend/src/assets/assets.js`.
2. `ShopContext` provides currency, delivery fee, search state, cart operations, and navigation to the application.
3. Cart state is serialized to `localStorage` under the `cart` key and restored when the app loads.
4. The backend loads configuration from `.env`, connects to MongoDB and Cloudinary, and mounts user routes under `/api/user`.
5. The planned integration replaces static products and local-only authentication with API-backed state while preserving guest-cart behavior.

## Security and Production Checklist

- Store all secrets in environment variables or a managed secret store.
- Never return passwords or expose password hashes in API responses.
- Use a strong, rotated `JWT_SECRET` and add token expiry.
- Add authentication and role-based authorization middleware before admin or order routes.
- Validate and sanitize request bodies, query parameters, IDs, addresses, and uploaded files.
- Calculate product prices and order totals on the server.
- Verify Stripe webhooks and Razorpay signatures on the server.
- Restrict CORS to the deployed frontend origin.
- Add rate limiting and consistent HTTP status codes for public auth endpoints.
- Use HTTPS in production and avoid logging tokens, payment data, or personal information.
- Add database indexes for email, product search fields, and order lookup fields.

## Verification Before Release

Run the available checks from `frontend/`:

```bash
npm run lint
npm run build
```

Also verify manually that:

- The home, collection, product, cart, login, place-order, and orders routes render directly.
- Cart contents survive a page refresh and quantity zero removes an item.
- Missing product sizes prevent add-to-cart.
- Registration rejects invalid email addresses and passwords shorter than eight characters.
- API startup fails visibly when MongoDB configuration is invalid.
- Payment success, cancellation, duplicate webhook, and network-failure paths are covered before launch.

## Contribution Workflow

1. Create a focused branch from the current main branch.
2. Keep frontend and backend changes scoped to one feature where possible.
3. Update this README when commands, environment variables, routes, or completion status change.
4. Run `npm run lint` and `npm run build` in `frontend/` before opening a pull request.
5. Include a short test description and screenshots for user-facing changes.

## License

The backend package currently declares the ISC license. Confirm the intended license for the complete repository before public distribution and add a root license file at that time.