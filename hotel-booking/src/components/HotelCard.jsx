const HotelCard = ({ hotel, onBook }) => {
  return (
    <div className="card">
      <img src={hotel.image} />
      <div style={{ padding: "10px" }}>
        <h3>{hotel.name}</h3>
        <p>{hotel.location}</p>
        <p>⭐ {hotel.rating}</p>
        <h4>₹{hotel.price}/night</h4>

        <button className="btn" onClick={() => onBook(hotel)}>
          Book Now
        </button>
      </div>
    </div>
  );
};

export default HotelCard;