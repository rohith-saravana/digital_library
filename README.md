# Digital Library Access and Reservation Portal

A fast, full-stack digital library system with dynamic search and real-time reservations.

## Features

- **Dynamic Search**: Real-time book catalog search with multiple filters
- **Atomic Reservations**: Secure book reservation with transaction management
- **Role-based Access**: Member and Admin roles with different permissions
- **JWT Authentication**: Secure token-based authentication
- **Responsive Design**: Mobile-friendly React SPA

## Tech Stack

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express.js, JWT
- **Database**: MongoDB with Mongoose
- **Architecture**: RESTful API with optimized schemas

## Quick Start

1. **Install dependencies**:
   ```bash
   npm run install-all
   ```

2. **Start MongoDB** (ensure MongoDB is running locally)

3. **Start the application**:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Database Schema

### Books Collection
- Optimized with text indexes for search
- Denormalized reservation data for performance
- Available/total copies tracking

### Members Collection
- Role-based access (member/admin)
- Encrypted passwords with bcrypt
- Embedded active reservations

### Transactions Collection
- Centralized transaction logging
- Denormalized member/book data
- Status tracking for reservations

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Books
- `GET /api/books/search` - Dynamic book search
- `POST /api/books/reserve/:id` - Reserve a book
- `POST /api/books` - Add book (Admin only)

### Members
- `GET /api/members/profile` - Get user profile
- `GET /api/members/transactions` - Get user transactions
- `GET /api/members` - Get all members (Admin only)

## Performance Features

- Text search indexes on books
- Denormalized data for fast queries
- Atomic operations for reservations
- Optimized MongoDB queries
- React hooks for efficient state management

## Security

- JWT token authentication
- Password hashing with bcrypt
- Role-based route protection
- Input validation and sanitization