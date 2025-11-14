// src/components/MapView.jsx
import React, { useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Tooltip,
  LayersControl,
  LayerGroup,
  useMapEvents,
} from "react-leaflet";

const { BaseLayer, Overlay } = LayersControl;

function getColor(level) {
  if (level === "alto") return "#ff5c7b";
  if (level === "medio") return "#ffb547";
  return "#36dd83";
}

function ClickHandler({ enabled, onAddReport }) {
  useMapEvents({
    click(e) {
      if (!enabled) return;
      const { lat, lng } = e.latlng;
      onAddReport(lat, lng);
    },
  });
  return null;
}

export default function MapView({ segments, reports, reportMode, onAddReport }) {
  const [satellite, setSatellite] = useState(false);

  const center =
    segments.length > 0
      ? [segments[0].lat, segments[0].lon]
      : [20.5, -87.0];

  return (
    <div className="vc-map-shell">
      <div className="vc-map-topbar">
        <div className="vc-map-titleblock">
          <h3>Mapa de riesgo de recale</h3>
          <p>
            Marcadores con código de color indican probabilidad de recale de
            sargazo por tramo de costa.
          </p>
        </div>
        <button
          type="button"
          className={`vc-map-mode ${satellite ? "vc-map-mode-on" : ""}`}
          onClick={() => setSatellite((prev) => !prev)}
        >
          <span className="vc-map-mode-dot" />
          {satellite ? "Satélite activo" : "Modo satélite"}
        </button>
      </div>

      <div className="vc-map-frame">
        <MapContainer
          center={center}
          zoom={6}
          scrollWheelZoom={true}
          className="vc-map-canvas"
        >
          <ClickHandler enabled={reportMode} onAddReport={onAddReport} />

          <LayersControl position="topright">
            <BaseLayer checked={!satellite} name="Océano claro">
              <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png" />
            </BaseLayer>
            <BaseLayer checked={satellite} name="Satélite (demo)">
              {/* No es satélite real, pero funciona como modo alternativo visual */}
              <TileLayer url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png" />
            </BaseLayer>

            <Overlay checked name="Riesgo alto">
              <LayerGroup>
                {segments
                  .filter((s) => s.risk_level === "alto")
                  .map((s) => (
                    <CircleMarker
                      key={`hi-${s.segment_id}`}
                      center={[s.lat, s.lon]}
                      radius={7}
                      pathOptions={{
                        color: getColor("alto"),
                        fillColor: getColor("alto"),
                        fillOpacity: 0.9,
                      }}
                    >
                      <Tooltip>
                        <div>
                          <strong>Segmento {s.segment_id}</strong>
                          <br />
                          Riesgo: alto
                          <br />
                          Score: {s.risk_score.toFixed(2)}
                        </div>
                      </Tooltip>
                    </CircleMarker>
                  ))}
              </LayerGroup>
            </Overlay>

            <Overlay checked name="Riesgo medio">
              <LayerGroup>
                {segments
                  .filter((s) => s.risk_level === "medio")
                  .map((s) => (
                    <CircleMarker
                      key={`mid-${s.segment_id}`}
                      center={[s.lat, s.lon]}
                      radius={6}
                      pathOptions={{
                        color: getColor("medio"),
                        fillColor: getColor("medio"),
                        fillOpacity: 0.9,
                      }}
                    >
                      <Tooltip>
                        <div>
                          <strong>Segmento {s.segment_id}</strong>
                          <br />
                          Riesgo: medio
                          <br />
                          Score: {s.risk_score.toFixed(2)}
                        </div>
                      </Tooltip>
                    </CircleMarker>
                  ))}
              </LayerGroup>
            </Overlay>

            <Overlay name="Riesgo bajo">
              <LayerGroup>
                {segments
                  .filter((s) => s.risk_level === "bajo")
                  .map((s) => (
                    <CircleMarker
                      key={`low-${s.segment_id}`}
                      center={[s.lat, s.lon]}
                      radius={5}
                      pathOptions={{
                        color: getColor("bajo"),
                        fillColor: getColor("bajo"),
                        fillOpacity: 0.9,
                      }}
                    >
                      <Tooltip>
                        <div>
                          <strong>Segmento {s.segment_id}</strong>
                          <br />
                          Riesgo: bajo
                          <br />
                          Score: {s.risk_score.toFixed(2)}
                        </div>
                      </Tooltip>
                    </CircleMarker>
                  ))}
              </LayerGroup>
            </Overlay>

            <Overlay checked name="Reportes manuales">
              <LayerGroup>
                {reports.map((r) => (
                  <CircleMarker
                    key={`report-${r.id}`}
                    center={[r.lat, r.lon]}
                    radius={7}
                    pathOptions={{
                      color: "#c4b5fd",
                      fillColor: "#e9d5ff",
                      fillOpacity: 0.95,
                    }}
                  >
                    <Tooltip>
                      <div>
                        <strong>Reporte manual</strong>
                        <br />
                        {r.lat.toFixed(3)}, {r.lon.toFixed(3)}
                        <br />
                        {new Date(r.created_at).toLocaleString()}
                      </div>
                    </Tooltip>
                  </CircleMarker>
                ))}
              </LayerGroup>
            </Overlay>
          </LayersControl>
        </MapContainer>
      </div>
    </div>
  );
}
