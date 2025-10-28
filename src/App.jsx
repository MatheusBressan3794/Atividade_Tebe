import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const API_KEY = "8mX7gZlFBm0bJ7jjhjg8atBpr5eGql72xYvIMpT4";

  const [spots, setSpots] = useState([]);
  const [selectedSpotId, setSelectedSpotId] = useState("");
  const [spotData, setSpotData] = useState(null);
  const [loadingSpots, setLoadingSpots] = useState(false);
  const [loadingSpotData, setLoadingSpotData] = useState(false);

  // Buscar lista de pontos
  useEffect(() => {
    const getSpots = async () => {
      try {
        setLoadingSpots(true);
        const response = await axios.get("https://api.iotebe.com/v2/spot", {
          headers: { "x-api-key": API_KEY },
        });
        setSpots(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingSpots(false);
      }
    };

    getSpots();
  }, []);

  // Buscar dados do ponto selecionado
  useEffect(() => {
    const getSpotData = async () => {
      if (!selectedSpotId) return;
      try {
        setLoadingSpotData(true);
        const response = await axios.get(
          `https://api.iotebe.com/v2/spot/${selectedSpotId}/ng1vt/global_data/data`,
          { headers: { "x-api-key": API_KEY } }
        );
        setSpotData(response.data[0]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingSpotData(false);
      }
    };

    getSpotData();
  }, [selectedSpotId]);

  return (
    <div className="container">
      <h1 className="title">Monitor de Pontos de Coleta</h1>

      {loadingSpots && <p className="loading">Carregando pontos...</p>}

      {spots.length > 0 && (
        <div className="select-box">
          <label htmlFor="spot">Escolha um ponto:</label>
          <select
            id="spot"
            value={selectedSpotId}
            onChange={(e) => setSelectedSpotId(e.target.value)}
          >
            <option value="">Selecione um ponto de coleta</option>
            {spots.map((spot) => (
              <option key={spot.spot_id} value={spot.spot_id}>
                {spot.spot_name}
              </option>
            ))}
          </select>
        </div>
      )}

      {loadingSpotData && <p className="loading">Carregando dados...</p>}

      {spotData && (
        <div className="card">
          <h2>{spotData.spot_name || "Dados do Ponto"}</h2>
          <p><strong>Última atualização:</strong> {new Date(spotData.timestamp).toLocaleString()}</p>
          <div className="grid">
            <p><strong>Temperatura:</strong> {spotData.temperature}°C</p>
            <p><strong>Aceleração Axial:</strong> {spotData.acceleration_axial}</p>
            <p><strong>Aceleração Horizontal:</strong> {spotData.acceleration_horizontal}</p>
            <p><strong>Aceleração Vertical:</strong> {spotData.acceleration_vertical}</p>
            <p><strong>Velocidade Axial:</strong> {spotData.velocity_axial}</p>
            <p><strong>Velocidade Horizontal:</strong> {spotData.velocity_horizontal}</p>
            <p><strong>Velocidade Vertical:</strong> {spotData.velocity_vertical}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
