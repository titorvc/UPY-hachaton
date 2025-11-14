// src/services/api.js
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Lista aproximada de segmentos a lo largo de la costa de Yucatán y Q. Roo
// (coordenadas muy simplificadas solo para demo)
const COAST_SEGMENTS = [
  // Costa norte de Yucatán
  { segment_id: 0, lon: -90.0, lat: 21.3 },
  { segment_id: 1, lon: -89.8, lat: 21.3 },
  { segment_id: 2, lon: -89.6, lat: 21.3 },
  { segment_id: 3, lon: -89.4, lat: 21.3 },
  { segment_id: 4, lon: -89.2, lat: 21.3 },
  { segment_id: 5, lon: -89.0, lat: 21.3 },
  { segment_id: 6, lon: -88.8, lat: 21.2 },
  { segment_id: 7, lon: -88.6, lat: 21.1 },
  { segment_id: 8, lon: -88.4, lat: 21.0 },

  // Esquina noreste / Holbox – Isla Mujeres
  { segment_id: 9, lon: -87.8, lat: 21.6 },
  { segment_id: 10, lon: -87.6, lat: 21.4 },
  { segment_id: 11, lon: -87.4, lat: 21.2 },

  // Costa Caribe norte (Cancún–Playa)
  { segment_id: 12, lon: -86.9, lat: 21.1 },
  { segment_id: 13, lon: -86.9, lat: 20.9 },
  { segment_id: 14, lon: -87.0, lat: 20.7 },
  { segment_id: 15, lon: -87.1, lat: 20.5 },
  { segment_id: 16, lon: -87.2, lat: 20.3 },

  // Costa Caribe media (Playa–Tulum)
  { segment_id: 17, lon: -87.3, lat: 20.1 },
  { segment_id: 18, lon: -87.4, lat: 19.9 },
  { segment_id: 19, lon: -87.5, lat: 19.7 },

  // Costa sur (Tulum–Mahahual)
  { segment_id: 20, lon: -87.5, lat: 19.5 },
  { segment_id: 21, lon: -87.6, lat: 19.3 },
  { segment_id: 22, lon: -87.7, lat: 19.1 },
  { segment_id: 23, lon: -87.8, lat: 18.9 },
  { segment_id: 24, lon: -87.9, lat: 18.7 },
  { segment_id: 25, lon: -88.0, lat: 18.5 },
];

function generateMockData(dateStr) {
  return {
    source: "mock",
    date: dateStr,
    results: COAST_SEGMENTS.map((seg) => {
      const riskScore = Math.random();
      let level = "bajo";
      if (riskScore > 0.66) level = "alto";
      else if (riskScore > 0.33) level = "medio";

      return {
        ...seg,
        risk_score: riskScore,
        risk_level: level,
      };
    }),
  };
}

export async function fetchPredictions(date) {
  const dateStr = date.toISOString().split("T")[0];

  try {
    // Contrato simple de la API:
    // POST /predict { "date": "YYYY-MM-DD" }
    const response = await axios.post(`${API_URL}/predict`, {
      date: dateStr,
    });

    return {
      source: "api",
      date: dateStr,
      results: response.data.results,
    };
  } catch (err) {
    console.warn("Error llamando a la API, usando mock:", err.message);
    return generateMockData(dateStr);
  }
}
