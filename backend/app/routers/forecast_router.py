from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.dataset import Dataset
from app.models.prediction import Prediction
from app.dependencies import get_current_user
from app.services.forecast_service import ForecastService

router = APIRouter(prefix="/forecast", tags=["Forecast"])


@router.post("/predict/{dataset_id}")
def predict_sales(
    dataset_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    dataset = db.query(Dataset).filter(Dataset.id == dataset_id).first()

    if not dataset:
        raise HTTPException(status_code=404, detail="Dataset not found")

    predicted_sales = ForecastService.train_model(dataset.filepath)

    prediction = Prediction(
        product_name="AI Forecast",
        predicted_sales=predicted_sales,
        forecast_date="Next Month"
    )

    db.add(prediction)
    db.commit()

    return {
        "predicted_sales": predicted_sales
    }