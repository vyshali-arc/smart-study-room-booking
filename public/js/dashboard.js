// Open booking modal
function openBookingForm(roomId, roomName) {
  document.getElementById('roomId').value = roomId;
  document.getElementById('roomNameDisplay').textContent = roomName;
  document.getElementById('bookingModal').style.display = 'block';
  
  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('bookingDate').setAttribute('min', today);
}

// Close booking modal
function closeBookingForm() {
  document.getElementById('bookingModal').style.display = 'none';
  document.getElementById('bookingForm').reset();
}

// Submit booking form
async function submitBooking(event) {
  event.preventDefault();

  const roomId = document.getElementById('roomId').value;
  const bookingDate = document.getElementById('bookingDate').value;
  const startTime = document.getElementById('startTime').value;
  const endTime = document.getElementById('endTime').value;
  const numberOfPeople = document.getElementById('numberOfPeople').value;
  const purpose = document.getElementById('purpose').value;

  // Validate times
  if (startTime >= endTime) {
    alert('End time must be after start time');
    return;
  }

  try {
    const response = await fetch('/dashboard/book-room', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        roomId,
        bookingDate,
        startTime,
        endTime,
        numberOfPeople,
        purpose,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      alert('Booking created successfully!');
      closeBookingForm();
      location.reload();
    } else {
      alert(data.message || 'Error creating booking');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Error creating booking');
  }
}

// Cancel booking
async function cancelBooking(bookingId) {
  if (!confirm('Are you sure you want to cancel this booking?')) {
    return;
  }

  try {
    const response = await fetch('/dashboard/cancel-booking', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ bookingId }),
    });

    const data = await response.json();

    if (response.ok) {
      alert('Booking cancelled successfully');
      location.reload();
    } else {
      alert(data.message || 'Error cancelling booking');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Error cancelling booking');
  }
}

// Scroll to section
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// Close modal when clicking outside
window.onclick = function (event) {
  const modal = document.getElementById('bookingModal');
  if (event.target === modal) {
    closeBookingForm();
  }
};
