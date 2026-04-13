import React, { useState } from "react";
import { useBooking } from "../context/BookingContext";

const Reservation = () => {
  const { isSeatTaken, bookings } = useBooking();
  const [selected, setSelected] = useState(null);

  const ReservationForm = ({ seatNumber, onComplete }) => {
    const { addBooking } = useBooking();
    const [data, setData] = useState({
      firstName: "",
      lastName: "",
      email: "",
    });

    const onSubmit = (e) => {
      e.preventDefault();
      addBooking({ ...data, seatNumber });
      onComplete();
    };

    const update = (field, val) => {
      setData((prev) => ({ ...prev, [field]: val }));
    };

    return (
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h3 style={{ paddingLeft: "0px" }}>Berth #{seatNumber}</h3>
          <button onClick={onComplete}>X</button>
        </div>

        <form onSubmit={onSubmit}>
          <div>
            <label style={{ fontSize: 12, color: "#64748b" }}>
              Passenger Name
            </label>
            <div style={{ display: "flex", gap: 10, marginTop: 5 }}>
              <input
                required
                className="input-field"
                placeholder="First"
                value={data.firstName}
                onChange={(e) => update("firstName", e.target.value)}
              />
              <input
                required
                className="input-field"
                placeholder="Last"
                value={data.lastName}
                onChange={(e) => update("lastName", e.target.value)}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: 12, color: "#64748b" }}>
              Contact Email
            </label>
            <input
              required
              type="email"
              className="input-field"
              style={{ marginTop: 5 }}
              placeholder="email@example.com"
              value={data.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ padding: 10, width: "100%", marginTop: 10 }}
          >
            Book Berth
          </button>
        </form>
      </div>
    );
  };
  const lowerSeats = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  ];
  const upperSeats = [
    21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
    40,
  ];

  const Berth = ({ id, status }) => (
    <div
      className={`berth-seat ${status}`}
      onClick={() =>
        status !== "booked" && setSelected(id === selected ? null : id)
      }
    >
      <div className="pillow" />
      <span className="berth-number">{id}</span>
    </div>
  );

  const renderDeck = (label, seats, isLower) => {
    const topRow = seats.slice(0, 14); // Double seats
    const bottomRow = seats.slice(13, 20); // Single seats

    return (
      <div className="deck">
        <h3 className="deck-name">{label}</h3>
        <div className="deck-box">
          {/* Front / Steering */}
          <div className="deck-front">
            {isLower && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#999"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ paddingRight: "0px" }}
              >
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 2v20"></path>
                <path d="M2 12h20"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            )}
          </div>

          <div className="berth">
            {/* Top Row: Double side */}
            <div className="double-row">
              {[0, 1, 2, 3, 4, 5, 6].map((col) => (
                <div className="column-pair" key={col}>
                  {[0, 1].map((offset) => {
                    const id = topRow[col * 2 + offset];
                    const status = isSeatTaken(id)
                      ? "booked"
                      : selected === id
                        ? "selected"
                        : "available";
                    return <Berth key={id} id={id} status={status} />;
                  })}
                </div>
              ))}
            </div>
            <div />{" "}
            {/* Replaced unused deck-aisle class but kept for gap spacing calculations */}
            {/* Bottom Row: Single side */}
            <div className="single-row">
              {[0, 1, 2, 3, 4, 5, 6].map((col) => {
                const id = bottomRow[col];
                if (!id) return <div key={col} className="berth-placeholder" />;
                const status = isSeatTaken(id)
                  ? "booked"
                  : selected === id
                    ? "selected"
                    : "available";
                return <Berth key={id} id={id} status={status} />;
              })}
            </div>
          </div>

          {/* Rear / Toilet */}
          <div className="deck-rear">
            <div className="toilet">
              <div className="toilet-handle" />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="info">
        Click on an Available seat to proceed with your transaction.
      </div>

      <div className="split-layout">
        <div>
          {renderDeck("Lower Deck", lowerSeats, true)}
          {renderDeck("Upper Deck", upperSeats, false)}
        </div>

        <div>
          {selected ? (
            <ReservationForm
              seatNumber={selected}
              onComplete={() => setSelected(null)}
            />
          ) : (
            <div className="info-card">
              <h3>Select a Seat</h3>
              <p>
                Please click on an available berth to pick your seat for the
                journey.
              </p>

              <div className="side-info-summary">
                <div className="total-info">
                  <strong>{40 - bookings.length}</strong>
                  <span>Available</span>
                </div>
                <div className="total-info">
                  <strong>{bookings.length}</strong>
                  <span>Booked</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reservation;
