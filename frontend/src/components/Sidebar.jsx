// src/components/Sidebar.jsx
import React from "react";

export default function Sidebar({
  date,
  setDate,
  riskFilter,
  setRiskFilter,
  onPredict,
  source,
  loading,
  reportMode,
  setReportMode,
}) {
  const handleDateChange = (e) => setDate(new Date(e.target.value));

  return (
    <aside className="vc-vision-sidebar glass-panel">
      <div className="vc-sidebar-header">
        <div className="vc-logo-orb">🌊</div>
        <div className="vc-sidebar-titleblock">
          <h2>Vigilantes del Caribe</h2>
          <p>Climate Intelligence para el sargazo</p>
        </div>
      </div>

      <p className="vc-sidebar-tagline">
        Predice el riesgo de recale de sargazo y prioriza la respuesta en
        Yucatán y Quintana Roo.
      </p>

      {/* Date picker */}
      <div className="vc-field-group">
        <label className="vc-field-label">Fecha a predecir</label>
        <div className="vc-field-shell">
          <input
            type="date"
            className="vc-field-input"
            value={date.toISOString().split("T")[0]}
            onChange={handleDateChange}
          />
        </div>
      </div>

      {/* Risk selector */}
      <div className="vc-field-group">
        <label className="vc-field-label">Riesgo mínimo a mostrar</label>
        <div className="vc-field-shell">
          <select
            className="vc-field-input"
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
          >
            <option value="bajo">Bajo</option>
            <option value="medio">Medio</option>
            <option value="alto">Alto</option>
          </select>
        </div>
      </div>

      {/* CTA */}
      <button
        className="vc-vision-cta"
        onClick={onPredict}
        disabled={loading}
      >
        {loading ? "Calculando…" : "Calcular riesgo"}
      </button>

      {/* Warning chip */}
      <div className="vc-warning-chip">
        <div className="vc-warning-dot" />
        <div>
          <p className="vc-warning-title">
            {source === "api" ? "Motor conectado" : "Datos mock activos"}
          </p>
          <p className="vc-warning-subtitle">
            {source === "api"
              ? "Usando predicciones en vivo desde la API."
              : "Usando datos sintéticos mientras el modelo se entrena."}
          </p>
        </div>
      </div>

      {/* Toggle Vision-style */}
      <div className="vc-toggle-row">
        <div>
          <p className="vc-toggle-title">Registrar en mapa</p>
          <p className="vc-toggle-subtitle">
            Activa el modo para añadir reportes manuales tocando el mapa.
          </p>
        </div>
        <button
          className={`vc-switch ${reportMode ? "vc-switch-on" : ""}`}
          onClick={() => setReportMode((prev) => !prev)}
          type="button"
        >
          <span className="vc-switch-thumb" />
        </button>
      </div>
    </aside>
  );
}
