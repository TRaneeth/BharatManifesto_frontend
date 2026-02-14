function PartyCard({ party, onClick }) {
  return (
    <div className="party-card" onClick={onClick}>
      <img
        src={`http://localhost:5000${party.logoUrl}`}
        alt="logo"
        className="party-logo"
      />

      <h3>{party.name}</h3>

      <button className="btn">View Manifestos →</button>
    </div>
  );
}

export default PartyCard;
