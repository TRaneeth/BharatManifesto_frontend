import { useEffect, useState } from "react";
import axios from "axios";

function ManifestoList({ party }) {
  const [manifestos, setManifestos] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/manifestos/${party._id}`)
      .then((res) => setManifestos(res.data));
  }, [party]);

  return (
    <div className="manifesto-box">
      <h2>{party.name} Manifestos</h2>

      {manifestos.map((m) => (
        <div key={m._id} className="manifesto-item">
          <p>📌 Year: {m.year}</p>

          <a
            href={`http://localhost:5000${m.pdfUrl}`}
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            View / Download PDF
          </a>
        </div>
      ))}
    </div>
  );
}

export default ManifestoList;
