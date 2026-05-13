import pandas as pd
from sklearn.linear_model import LinearRegression
import numpy as np


class ForecastService:

    @staticmethod
    def train_model(filepath):

        df = pd.read_csv(filepath)

        df.columns = [col.lower() for col in df.columns]

        if "sales" not in df.columns:
            raise Exception("Sales column missing")

        df["index"] = np.arange(len(df))

        X = df[["index"]]
        y = df["sales"]

        model = LinearRegression()
        model.fit(X, y)

        future_index = np.array([[len(df) + 1]])

        prediction = model.predict(future_index)

        return float(prediction[0])