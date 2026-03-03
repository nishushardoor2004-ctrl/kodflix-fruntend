# Kodflix with Auth

This workspace contains two separate applications:

- **frontend**: React-based UI for signup and login (Netflix theme).
- **backend**: Node/Express API that handles authentication and connects to a MySQL database hosted on Aiven.

## Setup

### Backend
```bash
cd backend
npm install
# configure .env if needed (DATABASE_URL already provided)
npm run dev   # or npm start
```

### Frontend
```bash
cd frontend
npm install
npm start
```

The React app uses a proxy to forward `/api` requests to the backend running on `localhost:5000`.

## API Endpoints
- `POST /api/signup` accepts JSON `{ username, password, email, phone }`, returns 201 on success.
- `POST /api/signin` accepts JSON `{ username, password }`, returns 250 on success.

## Notes
- Database connection may require network access; ensure your environment can reach Aiven's host.
- Passwords are stored in plaintext for demonstration only; use hashing in production.

## Workflow
1. Register via the signup form; you'll be redirected to the login page.
2. Login with your credentials; success triggers a redirect to `https://kodflix-tau.vercel.app/`.

Enjoy building and customizing Kodflix! 
