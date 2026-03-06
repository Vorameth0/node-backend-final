# Library Backend API

## Setup

Install dependencies

npm install

Run development server

npm run dev

Server will run at

http://localhost:3000

---

## API Endpoints

### Book

GET /api/book  
Get all books

POST /api/book  
Create a book

GET /api/book/:id  
Get book by id

PATCH /api/book/:id  
Update book

DELETE /api/book/:id  
Delete book

---

### Borrow

POST /api/borrow  
Borrow a book

GET /api/borrow  
Get borrow records

---

## Environment Variables

Create `.env.local`

MONGODB_URI=your_mongodb_connection_string  
ADMIN_SETUP_PASS=adminsetuppass  
JWT_SECRET=myjwtsecret

---

## Notes

MongoDB Atlas Network Access must allow

0.0.0.0/0