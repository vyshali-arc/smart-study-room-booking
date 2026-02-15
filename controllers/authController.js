const User = require('../models/User');

// Signup Controller
exports.signup = async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword, phone } = req.body;

    // Validation
    if (!fullName || !email || !password || !confirmPassword) {
      return res.status(400).render('signup', {
        message: 'Please provide all required fields',
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).render('signup', {
        message: 'Passwords do not match',
      });
    }

    // Check if email already exists
    const emailExists = await User.findOne({ email: email });
    if (emailExists) {
      return res.status(400).render('signup', {
        message: 'Email is already in use',
      });
    }

    // Create new user (password will be hashed by pre-save middleware)
    const newUser = await User.create({
      fullName,
      email,
      password,
      phone: phone || '',
    });

    // Set session
    req.session.userId = newUser._id;
    req.session.user = {
      id: newUser._id,
      fullName: newUser.fullName,
      email: newUser.email,
      role: newUser.role,
    };

    return res.status(201).redirect('/dashboard');
  } catch (error) {
    console.log(error);
    return res.status(500).render('signup', {
      message: error.message || 'An error occurred during signup',
    });
  }
};

// Login Controller
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).render('login', {
        message: 'Please provide email and password',
      });
    }

    // Find user and explicitly select password field
    const user = await User.findOne({ email: email }).select('+password');

    // Check if user exists and password matches
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).render('login', {
        message: 'Email or password is incorrect',
      });
    }

    // Set session
    req.session.userId = user._id;
    req.session.user = {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    };

    return res.status(200).redirect('/dashboard');
  } catch (error) {
    console.log(error);
    return res.status(500).render('login', {
      message: error.message || 'An error occurred during login',
    });
  }
};

// Logout Controller
exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send('Could not log out');
    }
    res.redirect('/');
  });
};
