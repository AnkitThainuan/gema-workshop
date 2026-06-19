# GEMA Education Technology — AI & Robotics Workshop

A full-stack workshop landing page built with **React.js** (frontend) and **Express.js** (backend), created as part of the GEMA Web Development Internship assignment.

---

## Project Structure

```
gema-workshop/
├── frontend/               # React.js application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── tokens.js           # Design tokens (colors)
│   │   │   ├── StarField.js        # Animated canvas hero background
│   │   │   ├── Navbar.js           # Fixed navigation bar
│   │   │   ├── DetailCard.js       # Workshop detail card
│   │   │   ├── FAQItem.js          # Accordion FAQ item
│   │   │   ├── RegistrationForm.js # Form with validation + API call
│   │   │   └── WorkshopPage.js     # Main page (Hero, Outcomes, FAQ, Register)
│   │   ├── App.js
│   │   └── index.js
│   ├── .env
│   └── package.json
│
└── backend/                # Express.js API
    ├── src/
    │   ├── validators.js       # Field validation logic
    │   ├── enquiryRoutes.js    # POST /api/enquiry route
    │   └── server.js           # App entry point
    ├── .env
    └── package.json
```

---

## Getting Started

### Backend
```bash
cd backend
npm install
npm run dev        # runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm start          # runs on http://localhost:3000
```

The frontend is pre-configured to proxy API requests to `http://localhost:5000` via the `proxy` field in `package.json`.

---

## API Reference

### `POST /api/enquiry`
Submit a workshop registration enquiry.

**Request Body**
```json
{
  "name":  "Aanya Sharma",
  "email": "parent@example.com",
  "phone": "9876543210"
}
```

**Success Response (201)**
```json
{
  "success": true,
  "message": "Thank you for your enquiry! We will get in touch with you shortly.",
  "data": { "id": "...", "name": "Aanya Sharma", "submittedAt": "..." }
}
```

**Validation Error (422)**
```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": ["A valid email address is required."]
}
```

### `GET /api/enquiry`
Returns all submitted enquiries (admin use).

### `GET /health`
Health check endpoint.

---

## Features
- Responsive design (mobile-first)
- Animated star/circuit canvas hero
- Smooth FAQ accordion
- Client-side + server-side form validation
- Loading states and success/error feedback
- Clean component structure with design tokens

## Approach
Built with a component-first mindset — each UI element is its own isolated, reusable module. Design tokens are centralised in `tokens.js` so the colour system is consistent and easy to update. The Express backend separates routing (`enquiryRoutes.js`) from validation logic (`validators.js`) for clarity and testability.

## Future Improvements
- MongoDB integration with Mongoose for persistent storage
- TypeScript across both frontend and backend
- Confirmation email via Nodemailer
- Jest unit tests for API routes
- Vercel (frontend) + Railway (backend) deployment
