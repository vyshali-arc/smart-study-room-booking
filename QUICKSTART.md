# Quick Start Guide

## 5-Minute Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start MongoDB
Make sure MongoDB is running on your system:
```bash
mongod
```

### Step 3: Run the Application
```bash
npm run dev
```

The app will start on `http://localhost:3000`

### Step 4: Seed Database (Optional)
To add sample rooms:
```bash
node scripts/seedDatabase.js
```

## Testing the App

1. **Sign Up**
   - Go to http://localhost:3000
   - Click "Sign Up"
   - Fill in your details
   - Create account

2. **Login**
   - Click "Login" with your credentials
   - Access dashboard

3. **Book a Room**
   - Select a room
   - Choose date and time
   - Confirm booking

4. **View Bookings**
   - See all your bookings in dashboard
   - Cancel if needed

## Important Credentials

After seeding database, sample rooms are added:
- Silent Study Room A (4 people)
- Group Discussion Room B (8 people)
- Presentation Room C (15 people)
- Quiet Corner D (2 people)
- Collaborative Space E (10 people)

## Troubleshooting

**Port 3000 already in use?**
- Change PORT in .env file

**MongoDB won't connect?**
- Make sure mongod is running
- Check .env MONGODB_URI

**Can't create account?**
- Email already exists? Use different email
- All fields required

## Project Submission

Before submitting, ensure:
1. ✅ All dependencies installed
2. ✅ Database populated with sample rooms
3. ✅ Can signup and login
4. ✅ Can book rooms
5. ✅ Can view dashboard
6. ✅ Password is hashed (check DB)
7. ✅ Email duplication prevented (try duplicate signup)
8. ✅ POST methods used for auth routes

## Next Steps

1. Record project explanation video (5+ minutes)
2. Record Node.js interview questions answers
3. Push to GitHub
4. Submit links as per instructions
