// src/components/StatsPanel.jsx
import React from "react";

export default function StatsPanel({ segments }) {
  const total = segments.length;
  const altos = segments.filter((s) => s.risk_level === "alto").length;
  const medios = segments.filter((s) => s.risk_level === "medio").length;
  const bajos = segments.filter((s) => s.risk_level === "bajo").length;

  return (
    <div className="vc-metrics-strip">
      <div className="vc-metric-pill glass-panel">
        <span className="vc-metric-label">Tramos totales</span>
        <span className="vc-metric-value">{total}</span>
      </div>
      <div className="vc-metric-pill glass-panel vc-metric-high">
        <span className="vc-metric-label">Riesgo alto</span>
        <span className="vc-metric-value">{altos}</span>
      </div>
      <div className="vc-metric-pill glass-panel vc-metric-medium">
        <span className="vc-metric-label">Riesgo medio</span>
        <span className="vc-metric-value">{medios}</span>
      </div>
      <div className="vc-metric-pill glass-panel vc-metric-low">
        <span className="vc-metric-label">Riesgo bajo</span>
        <span className="vc-metric-value">{bajos}</span>
      </div>
    </div>
  );
}
