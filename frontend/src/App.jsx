// src/App.jsx
import React, { useState } from "react";
import "./App.css";
import { fetchPredictions } from "./services/api";
import Sidebar from "./components/Sidebar";
import StatsPanel from "./components/StatsPanel";
import MapView from "./components/MapView";

const LEVEL_ORDER = { bajo: 0, medio: 1, alto: 2 };

function filterByRiskLevel(segments, minLevel) {
  const minVal = LEVEL_ORDER[minLevel];
  return segments.filter((s) => LEVEL_ORDER[s.risk_level] >= minVal);
}

export default function App() {
  const [date, setDate] = useState(new Date());
  const [riskFilter, setRiskFilter] = useState("medio");
  const [segments, setSegments] = useState([]);
  const [source, setSource] = useState(null);
  const [loading, setLoading] = useState(false);

  const [reportMode, setReportMode] = useState(false);
  const [reports, setReports] = useState([]);

  const handlePredict = async () => {
    setLoading(true);
    const res = await fetchPredictions(date);
    setSource(res.source);
    const filtered = filterByRiskLevel(res.results, riskFilter);
    setSegments(filtered);
    setLoading(false);
  };

  const handleAddReport = (lat, lon) => {
    const newReport = {
      id: reports.length,
      lat,
      lon,
      created_at: new Date().toISOString(),
    };
    setReports((prev) => [...prev, newReport]);
  };

  return (
    <div className="vc-vision-root">
      {/* Capa de “espacio” de fondo */}
      <div className="vc-vision-backdrop" />

      {/* Sidebar flotante */}
      <Sidebar
        date={date}
        setDate={setDate}
        riskFilter={riskFilter}
        setRiskFilter={setRiskFilter}
        onPredict={handlePredict}
        source={source}
        loading={loading}
        reportMode={reportMode}
        setReportMode={setReportMode}
      />

      {/* Área principal flotante */}
      <main className="vc-vision-main">
        {/* Barra superior de resumen */}
        <header className="vc-vision-header glass-panel">
          <div>
            <h1>Vigilantes del Caribe</h1>
            <p>
              Climate Intelligence que estima el riesgo de recale de sargazo
              en las costas de Yucatán y Quintana Roo.
            </p>
          </div>
          {loading && (
            <div className="vc-vision-chip">
              <span className="vc-chip-dot" />
              Calculando riesgo con el modelo de IA…
            </div>
          )}
        </header>

        <section className="vc-vision-metrics">
          <StatsPanel segments={segments} />
        </section>

        <section className="vc-vision-map glass-panel">
          <MapView
            segments={segments}
            reports={reports}
            reportMode={reportMode}
            onAddReport={handleAddReport}
          />
        </section>

        <section className="vc-vision-usecases">
          <div className="vc-usecases-header">
            <h2>Casos de uso</h2>
            <p>
              Cómo distintas audiencias usan Vigilantes del Caribe para tomar
              mejores decisiones frente al sargazo.
            </p>
          </div>
          <div className="vc-usecases-scroller">
            <article className="vc-usecase-card glass-panel">
              <h3>Planeación de brigadas</h3>
              <p>
                Las autoridades ambientales visualizan qué tramos de costa
                estarán en rojo y despliegan brigadas de limpieza con 24–72 h
                de anticipación.
              </p>
              <span className="vc-usecase-tag">Gobierno / Protección Civil</span>
            </article>

            <article className="vc-usecase-card glass-panel">
              <h3>Gestión turística</h3>
              <p>
                Hoteles y operadores ajustan operación en playa, actividades y
                comunicación con visitantes según el riesgo de recale por zona.
              </p>
              <span className="vc-usecase-tag">Hoteles / Operadores turísticos</span>
            </article>

            <article className="vc-usecase-card glass-panel">
              <h3>Alerta comunitaria</h3>
              <p>
                Comunidades costeras reportan recale manualmente en el mapa y
                reciben alertas tempranas para proteger ecosistemas sensibles.
              </p>
              <span className="vc-usecase-tag">Comunidades / Ciencia ciudadana</span>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
