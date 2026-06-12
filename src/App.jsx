import "./App.css";
import { useState } from "react";

function App() {
  const [booking, setBooking] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(e.target);

    const data = {
      name: form.get("name"),
      from: form.get("from"),
      to: form.get("to"),
      date: form.get("date"),
      travelType: form.get("travelType"),
      ticketNo: "TR" + Math.floor(Math.random() * 100000),
    };

    setBooking(data);
    e.target.reset();
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2>TravelGo</h2>
      </nav>

      <div className="hero">
        <h1>Book Your Journey</h1>
        <p>Bus • Train • Flight</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Passenger Name"
            required
          />

          <select name="travelType" required>
            <option value="">Select Travel Type</option>
            <option>Bus</option>
            <option>Train</option>
            <option>Flight</option>
          </select>

          <input
            type="text"
            name="from"
            placeholder="From"
            required
          />

          <input
            type="text"
            name="to"
            placeholder="To"
            required
          />

          <input type="date" name="date" required />

          <button type="submit">
            Book Ticket
          </button>
        </form>
      </div>

      {booking && (
        <div className="ticket">
          <h2>Booking Confirmed</h2>

          <p><b>Ticket No:</b> {booking.ticketNo}</p>
          <p><b>Name:</b> {booking.name}</p>
          <p><b>Travel:</b> {booking.travelType}</p>
          <p><b>From:</b> {booking.from}</p>
          <p><b>To:</b> {booking.to}</p>
          <p><b>Date:</b> {booking.date}</p>
        </div>
      )}
    </div>
  );
}

export default App;