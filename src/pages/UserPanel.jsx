import { useEffect, useState } from "react";
import axios from "axios";
import PartyCard from "../components/PartyCard";
import ManifestoList from "../components/ManifestoList";

function UserPanel() {
  const [states, setStates] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [parties, setParties] = useState([]);
  const [selectedParty, setSelectedParty] = useState(null);

  // Load States
  useEffect(() => {
    axios.get("http://localhost:5000/api/states").then((res) => {
      setStates(res.data);
    });
  }, []);

  // Load Parties when State Selected
  const handleStateChange = async (stateId) => {
    setSelectedState(stateId);
    setSelectedParty(null);

    const res = await axios.get(
      `http://localhost:5000/api/parties/${stateId}`
    );

    setParties(res.data);
  };

  return (
    <div className="container">
      {/* HERO SECTION */}
      <div className="hero">
        <h1>Explore Political Manifestos Across States</h1>
        <p>Select a state to view the manifestos by various political parties.</p>

        <select
          className="dropdown"
          onChange={(e) => handleStateChange(e.target.value)}
        >
          <option value="">Select Your State</option>
          {states.map((state) => (
            <option key={state._id} value={state._id}>
              {state.name}
            </option>
          ))}
        </select>
      </div>

      {/* PARTY SECTION */}
{selectedState && parties.length === 0 && (
  <div className="empty-message">
    ⚠ No elections / manifestos available for this Union Territory currently.
  </div>
)}

{parties.length > 0 && (
  <>
    <h2 className="section-title">Available Parties</h2>

    <div className="party-grid">
      {parties.map((party) => (
        <PartyCard
          key={party._id}
          party={party}
          onClick={() => setSelectedParty(party)}
        />
      ))}
    </div>
  </>
)}


      {/* MANIFESTO LIST */}
      {selectedParty && (
        <ManifestoList party={selectedParty} />
      )}
    </div>
  );
}

export default UserPanel;
