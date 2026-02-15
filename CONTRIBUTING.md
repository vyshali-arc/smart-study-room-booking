# CONTRIBUTING.md - Capstone Project Guidelines

## Project Development Notes

### Email Validation
The signup process includes:
- Email format validation using regex
- Unique email constraint in database
- Clear error message if email already exists

### Password Security
All passwords are hashed before storage:
- Uses bcryptjs with 10-round salt
- Password hashing occurs in User model pre-save middleware
- Original password is never stored

### Session Management
- Sessions stored in MongoDB
- 24-hour expiration
- Secure cookies in production
- Middleware protects authenticated routes

## Key Implementation Details

### Authentication Flow

**Signup Process:**
1. User submits form with POST to `/auth/register`
2. Validation checks for required fields
3. Email uniqueness check in database
4. Passwords compared and hashed
5. User created and session established
6. Redirect to dashboard

**Login Process:**
1. User submits credentials with POST to `/auth/login`
2. Email validation and user lookup
3. Password comparison with hashed value
4. Session created with user data
5. Redirect to dashboard

### Booking System

**Creating Booking:**
1. User selects room and time
2. Validation checks room capacity
3. Conflict detection for overlapping bookings
4. Cost calculation based on hours and price
5. Booking saved to database

**Cancelling Booking:**
1. User initiates cancellation
2. Ownership verification (user can only cancel own bookings)
3. Status updated to 'cancelled'
4. User feedback provided

## Testing the Application

### Test User Account
Use these credentials after signup:
- Email: test@example.com
- Password: Test@123

### Test Bookings
- Select different rooms
- Try overlapping times (should be rejected)
- Test with different group sizes
- Verify cost calculations

## Common Issues & Solutions

### Issue: Bookings not showing on dashboard
**Solution:** Check if bookings are saved to correct userId in database

### Issue: Password hashing not working
**Solution:** Ensure bcryptjs is installed and pre-save middleware is active

### Issue: Email duplication not prevented
**Solution:** Verify unique constraint is set on email field in schema

## Code Style Guidelines

- Use async/await for database operations
- Include try-catch error handling
- Log errors to console for debugging
- Use meaningful variable names
- Add comments for complex logic
- Validate all user inputs

## Database Operations

### User Model Operations
```javascript
// Create user (password auto-hashed)
const user = await User.create({ fullName, email, password });

// Find and authenticate
const user = await User.findOne({ email }).select('+password');
const isMatch = await user.matchPassword(password);
```

### Room Operations
```javascript
// Get active rooms
const rooms = await Room.find({ isActive: true });

// Get room details
const room = await Room.findById(roomId);
```

### Booking Operations
```javascript
// Create booking
const booking = await Booking.create({ userId, roomId, ... });

// Find user bookings with room details
const bookings = await Booking.find({ userId }).populate('roomId');

// Check booking conflicts
const conflict = await Booking.findOne({ roomId, bookingDate, ... });
```

## Deployment Considerations

Before deployment:
1. Update `.env` with production values
2. Use strong SESSION_SECRET
3. Enable secure cookies (secure: true)
4. Set NODE_ENV to production
5. Use MongoDB Atlas for cloud database
6. Enable HTTPS
7. Add rate limiting
8. Implement CORS properly

## Performance Optimization

- Use database indexes on frequently queried fields
- Implement pagination for large booking lists
- Cache frequently accessed rooms
- Minify CSS and JavaScript for production
- Use CDN for static assets
- Consider caching strategies

## Security Checklist

- ✅ Passwords are hashed
- ✅ Emails are validated
- ✅ Sessions use secure cookies
- ✅ Routes are protected with auth middleware
- ✅ User input is validated
- ✅ Error messages don't leak sensitive info
- ⏳ HTTPS enforced in production
- ⏳ Rate limiting for auth routes
- ⏳ CSRF protection (if needed)

## Additional Features to Consider

- Email confirmation for signup
- Password reset functionality
- User profile page
- Room reviews and ratings
- Booking history archive
- Admin panel for room management
- SMS notifications
- Calendar integration
