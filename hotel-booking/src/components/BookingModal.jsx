import { useState } from "react";

const BookingModal = ({ hotel, onClose }) => {
  const [name, setName] = useState("");

  if (!hotel) return null;

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.7)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <div style={{ background: "#1e293b", padding: "20px" }}>
        <h2>{hotel.name}</h2>
        <input
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button className="btn" onClick={() => {
          alert(`Booked by ${name}`);
          onClose();
        }}>
          Confirm Booking
        </button>

        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default BookingModal;