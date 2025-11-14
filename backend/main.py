import joblib
from fastapi import FastAPI
from pydantic import BaseModel
import random
import uvicorn

from fastapi.middleware.cors import CORSMiddleware  # <--- AÑADIR ESTA LÍNEA

app = FastAPI()

# --- AÑADIR ESTO ---
# Configurar CORS para permitir todas las conexiones (ideal para un hackatón)
origins = [
    "*", # Permite todos los orígenes
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"], # Permite todos los métodos (GET, POST, OPTIONS)
    allow_headers=["*"], # Permite todos los headers
)

# 1. Cargar el modelo al iniciar
try:
    model = joblib.load("modelo_rf.pkl")
    print("Modelo 'modelo_rf.pkl' cargado exitosamente.")
except FileNotFoundError:
    print("Error: 'modelo_rf.pkl' no encontrado.")
    print("Por favor, ejecuta primero 'train.py'.")
    model = None

# 2. Definir el formato de entrada del API
class PredictionRequest(BaseModel):
    lat: float
    lon: float

# 3. Definir el diccionario de etiquetas (ahora 0 o 1)
risk_labels = {
    0: "Riesgo Bajo / No Recale",
    1: "Riesgo Alto / Recale"
}

@app.get("/")
def read_root():
    return {"status": "Vigilantes del Caribe API (RF Realista) - Running"}

@app.post("/predict")
def predict_risk(request: PredictionRequest):
    
    if model is None:
        return {"error": "Modelo no cargado. Ejecuta train.py y reinicia el servidor."}, 500

    # --- SIMULACIÓN DE DATOS EN TIEMPO REAL ---
    # Simulamos los datos "actuales" que las APIs de Copernicus/NOAA nos darían
    sst_actual = random.uniform(25.0, 31.0)
    wind_speed_actual = random.uniform(0, 50)
    wind_direction_actual = random.randint(0, 360)
    current_speed_actual = random.uniform(0, 1.5)
    current_direction_actual = random.randint(0, 360)
    fai_index_actual = random.uniform(0.0, 0.2) # Simula un FAI actual
    # --- FIN DE SIMULACIÓN ---
    
    # 4. Preparar datos para el modelo
    # DEBE estar en el mismo orden que en train.py
    features = [[
        request.lat,
        request.lon,
        sst_actual,
        wind_speed_actual,
        wind_direction_actual,
        current_speed_actual,
        current_direction_actual,
        fai_index_actual
    ]]
    
    # 5. Hacer la predicción
    prediction_raw = model.predict(features)
    prediction_proba = model.predict_proba(features)
    
    # 6. Formatear la respuesta
    riesgo_id = int(prediction_raw[0])
    riesgo_etiqueta = risk_labels[riesgo_id]
    confianza = float(prediction_proba[0][riesgo_id])

    return {
        "location": {"lat": request.lat, "lon": request.lon},
        "risk_level_id": riesgo_id,
        "risk_label": riesgo_etiqueta,
        "confidence": round(confianza, 2),
        "simulated_realtime_data": { # Actualizado para la demo
            "sst_c": round(sst_actual, 1),
            "wind_speed_kmh": round(wind_speed_actual, 1),
            "wind_direction_deg": wind_direction_actual,
            "current_speed_ms": round(current_speed_actual, 2),
            "current_direction_deg": current_direction_actual,
            "fai_index_nearby": round(fai_index_actual, 3)
        }
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)

# Para correrlo: python main.py