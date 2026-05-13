from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine

from app.routers.auth_router import router as auth_router
from app.routers.dataset_router import router as dataset_router
from app.routers.forecast_router import router as forecast_router
from app.routers.dashboard_router import router as dashboard_router
from app.routers.report_router import router as report_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Advanced AI Demand Forecasting")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(dataset_router)
app.include_router(forecast_router)
app.include_router(dashboard_router)
app.include_router(report_router)


@app.get("/")
def home():
    return {
        "message": "Advanced AI Demand Forecasting API Running"
    }