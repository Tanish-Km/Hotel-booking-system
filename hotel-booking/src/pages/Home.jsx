import { useState } from "react";
import { hotels } from "../data/hotels";
import HotelCard from "../components/HotelCard";
import BookingModal from "../components/BookingModal";

const Home = () => {
  const [selectedHotel, setSelectedHotel] = useState(null);

  return (
    <div className="container">
      <h1>Find Your Stay</h1>

      <div className="grid">
        {hotels.map(h => (
          <HotelCard key={h.id} hotel={h} onBook={setSelectedHotel} />
        ))}
      </div>

      <BookingModal
        hotel={selectedHotel}
        onClose={() => setSelectedHotel(null)}
      />
    </div>
  );
};

export default Home;