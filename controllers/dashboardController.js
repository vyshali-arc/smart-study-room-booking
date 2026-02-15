const Room = require('../models/Room');
const Booking = require('../models/Booking');

// Get Dashboard Page
exports.getDashboard = async (req, res) => {
  try {
    const userId = req.session.userId;

    // Get user's bookings
    const userBookings = await Booking.find({ userId })
      .populate('roomId')
      .sort({ createdAt: -1 });

    // Get all available rooms
    const rooms = await Room.find({ isActive: true });

    // Calculate stats
    const stats = {
      totalBookings: userBookings.length,
      upcomingBookings: userBookings.filter(
        (b) => new Date(b.bookingDate) > new Date() && b.status !== 'cancelled'
      ).length,
      completedBookings: userBookings.filter((b) => b.status === 'completed')
        .length,
    };

    res.render('dashboard', {
      user: req.session.user,
      bookings: userBookings,
      rooms: rooms,
      stats: stats,
    });
  } catch (error) {
    console.log(error);
    res.status(500).render('dashboard', {
      message: 'Error loading dashboard',
    });
  }
};

// Create Booking
exports.createBooking = async (req, res) => {
  try {
    const { roomId, bookingDate, startTime, endTime, numberOfPeople, purpose } =
      req.body;
    const userId = req.session.userId;

    // Validation
    if (!roomId || !bookingDate || !startTime || !endTime || !numberOfPeople) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Get room to check capacity and price
    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found',
      });
    }

    if (numberOfPeople > room.capacity) {
      return res.status(400).json({
        success: false,
        message: `Room capacity is ${room.capacity} people`,
      });
    }

    // Check if room is already booked for the same time
    const existingBooking = await Booking.findOne({
      roomId,
      bookingDate,
      status: { $ne: 'cancelled' },
      $or: [
        {
          startTime: { $lt: endTime },
          endTime: { $gt: startTime },
        },
      ],
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'Room is already booked for this time slot',
      });
    }

    // Calculate total cost
    const [startHour] = startTime.split(':').map(Number);
    const [endHour] = endTime.split(':').map(Number);
    const hours = endHour - startHour;
    const totalCost = hours * room.pricePerHour;

    // Create booking
    const newBooking = await Booking.create({
      userId,
      roomId,
      bookingDate,
      startTime,
      endTime,
      numberOfPeople,
      purpose,
      totalCost,
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking: newBooking,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Error creating booking',
    });
  }
};

// Cancel Booking
exports.cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.body;
    const userId = req.session.userId;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    if (booking.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only cancel your own bookings',
      });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully',
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Error cancelling booking',
    });
  }
};
