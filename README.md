# Smart Study Room Booking System

A modern web application built with Node.js and Express.js that allows students to easily book study rooms with real-time availability tracking.

## Project Overview

**Smart Study Room Booking** is a practical solution for managing study room reservations in educational institutions. Students can browse available rooms, check amenities, book time slots, and manage their reservations all in one place.

### Key Features

✨ **User Authentication**
- Secure signup and login with password hashing using bcryptjs
- Session-based authentication
- Email uniqueness validation
- Password confirmation

📚 **Study Room Management**
- Browse available rooms with detailed information
- View room amenities (projector, whiteboard, AC, WiFi, etc.)
- Check room capacity and pricing
- Real-time availability checking

🎯 **Smart Booking System**
- Easy-to-use booking interface
- Check for conflicts in time slots
- Book rooms for specific dates and times
- Track number of attendees
- Calculate total cost automatically

📊 **Dashboard**
- View all your bookings
- See booking status (confirmed, pending, completed, cancelled)
- Cancel upcoming bookings
- Statistics overview (total bookings, upcoming, completed)

🔒 **Security Features**
- Password hashing for all user passwords
- Session management
- Email duplication prevention
- Protected routes requiring authentication

## Project Requirements Met

✅ **Mandatory Modules**
- Login Module - Secure user login with POST method
- Signup Module - User registration with email validation and password hashing
- Dashboard Module - Complete booking management interface

✅ **Key Requirements**
- POST method for Sign-In and Sign-Up
- Password hashing using bcryptjs
- Email duplication prevention
- Professional and user-friendly UI
- Database integration with MongoDB

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: HTML, CSS, JavaScript
- **Authentication**: Express Session, bcryptjs
- **View Engine**: Handlebars (HBS)

## Project Structure

```
smart-study-room-booking/
├── config/
│   └── db.js                 # Database connection
├── models/
│   ├── User.js              # User schema with password hashing
│   ├── Room.js              # Room schema
│   └── Booking.js           # Booking schema
├── controllers/
│   ├── authController.js    # Login, Signup, Logout logic
│   └── dashboardController.js # Dashboard and booking logic
├── routes/
│   ├── auth.js              # Authentication routes
│   └── dashboard.js         # Dashboard routes
├── middleware/
│   └── auth.js              # Authentication middleware
├── views/
│   ├── index.hbs            # Home page
│   ├── login.hbs            # Login page
│   ├── signup.hbs           # Signup page
│   ├── dashboard.hbs        # Dashboard page
│   └── 404.hbs              # 404 page
├── public/
│   ├── css/
│   │   └── style.css        # Global styles
│   └── js/
│       └── dashboard.js     # Client-side scripts
├── server.js                # Main server file
├── package.json             # Dependencies and scripts
└── .env                      # Environment variables
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-study-room-booking
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Edit `.env` file:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/smart-study-room
   SESSION_SECRET=your_secret_key_here
   NODE_ENV=development
   ```

4. **Start MongoDB**
   ```bash
   mongod
   ```

5. **Run the application**
   ```bash
   npm run dev
   ```
   Or for production:
   ```bash
   npm start
   ```

6. **Access the application**
   Open http://localhost:3000 in your browser

## Usage Guide

### Creating an Account
1. Click "Sign Up" on the home page
2. Enter your details (Full Name, Email, Phone)
3. Create a secure password
4. Click "Create Account"

### Logging In
1. Click "Login" on the home page
2. Enter your email and password
3. Click "Login"

### Booking a Room
1. Go to Dashboard
2. Select a room from "Available Rooms"
3. Click "Book Now"
4. Choose date, start time, end time, and number of people
5. Optionally add a purpose for the booking
6. Click "Confirm Booking"

### Managing Bookings
- View all your bookings in "My Bookings" section
- See booking status (confirmed, pending, completed, cancelled)
- Cancel upcoming bookings if needed

## API Endpoints

### Authentication
- `POST /auth/register` - Create new user account
- `POST /auth/login` - Login user
- `GET /auth/logout` - Logout user

### Dashboard
- `GET /dashboard` - Get dashboard with user's bookings and available rooms
- `POST /dashboard/book-room` - Create new booking
- `POST /dashboard/cancel-booking` - Cancel existing booking

## Database Schema

### User Collection
```javascript
{
  fullName: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (default: 'student'),
  phone: String,
  createdAt: Date
}
```

### Room Collection
```javascript
{
  name: String (required),
  capacity: Number (required),
  location: String (required),
  amenities: {
    hasProjector: Boolean,
    hasWhiteboard: Boolean,
    hasAC: Boolean,
    hasWifi: Boolean,
    hasLaptopCharger: Boolean
  },
  pricePerHour: Number,
  isActive: Boolean (default: true),
  createdAt: Date
}
```

### Booking Collection
```javascript
{
  userId: ObjectId (ref: User),
  roomId: ObjectId (ref: Room),
  bookingDate: Date (required),
  startTime: String (required),
  endTime: String (required),
  numberOfPeople: Number (required),
  purpose: String,
  status: String ('confirmed', 'pending', 'cancelled', 'completed'),
  totalCost: Number,
  createdAt: Date
}
```

## Security Implementation

### Password Security
- Passwords are hashed using bcryptjs before storing in database
- 10-round salt generation ensures strong hashing
- Password comparison uses bcryptjs for verification

### Email Validation
- Unique constraint on email field prevents duplicates
- Email format validation before signup
- User-friendly error messages for duplicate emails

### Session Management
- Express Session with MongoDB store for persistent sessions
- 24-hour session timeout
- Secure HttpOnly cookies in production
- CSRF protection ready

## Future Enhancements

- 📧 Email notifications for bookings
- 💳 Payment gateway integration
- ⭐ Room ratings and reviews
- 📱 Mobile app
- 🔔 Real-time notifications
- 👥 Group study features
- 📅 Calendar view for bookings
- 🗣️ In-app messaging

## Screenshots

The application features:
- Clean and modern interface
- Responsive design for mobile and desktop
- Intuitive navigation
- Professional color scheme (purple gradient theme)
- User-friendly forms and modals

## Troubleshooting

### Port Already in Use
Change PORT in `.env` file

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network connectivity

### Session Not Persisting
- Restart the application
- Clear browser cookies
- Check MongoDB connection

## Contributing

This is a capstone project. For submissions, ensure:
- All required modules are implemented
- Password hashing is in place
- Email duplication prevention works
- UI is professional and user-friendly
- Code is well-documented

## Author

**Your Name** - Capstone Project Submission

## License

This project is submitted as a capstone project and is for educational purposes.

## Submission Checklist

- ✅ GitHub repository created with full source code
- ✅ All three mandatory modules (Login, Signup, Dashboard) implemented
- ✅ Password hashing with bcryptjs
- ✅ Email duplication prevention
- ✅ POST method for authentication
- ✅ Professional UI design
- ✅ Database integration (MongoDB)
- ⏳ Project explanation video (5+ min) - To be recorded
- ⏳ Node.js interview questions video - To be recorded

## Support

For issues or questions during development, refer to the project documentation and the live class recordings.
