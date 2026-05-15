from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.auth_routes import router as auth_router
from app.routes.dataset_routes import router as dataset_router
from app.routes.forecast_routes import router as forecast_router

app = FastAPI()


# -----------------------------
# Enable CORS
# -----------------------------

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


# -----------------------------
# Include Routers
# -----------------------------

app.include_router(auth_router)
app.include_router(dataset_router)
app.include_router(forecast_router)


# -----------------------------
# Home Route
# -----------------------------

@app.get("/")
def home():

    return {
        "message": "AI Forecast API Running"
    }