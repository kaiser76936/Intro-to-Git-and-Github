import React, { useState } from "react";

function BookingForm() {
  const [form, setForm] = useState({
    date: "",
    time: "",
    guests: 1
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.date || !form.time) {
      setError("Please fill all required fields.");
      return;
    }

    setError("");
    alert("Booking submitted successfully!");
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Booking form">
      <label htmlFor="date">Choose date</label>
      <input
        id="date"
        name="date"
        type="date"
        value={form.date}
        onChange={handleChange}
        required
      />

      <label htmlFor="time">Choose time</label>
      <select
        id="time"
        name="time"
        value={form.time}
        onChange={handleChange}
        required
      >
        <option value="">Select time</option>
        <option>17:00</option>
        <option>18:00</option>
        <option>19:00</option>
      </select>

      <label htmlFor="guests">Number of guests</label>
      <input
        id="guests"
        name="guests"
        type="number"
        min="1"
        max="10"
        value={form.guests}
        onChange={handleChange}
      />

      {error && <p className="error">{error}</p>}

      <button type="submit">Book Now</button>
    </form>
  );
}

export default BookingForm;