import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression


class ForecastService:

    @staticmethod
    def train_model(filepath):

        df = pd.read_csv(filepath)

        # Ensure sales column exists
        if "sales" not in df.columns:
            raise Exception("CSV must contain 'sales' column")

        # Training data
        X = np.array(range(len(df))).reshape(-1, 1)
        y = df["sales"]

        model = LinearRegression()
        model.fit(X, y)

        # Predict next 6 months
        future_months = 6

        predictions = []

        for i in range(len(df), len(df) + future_months):

            predicted_value = model.predict([[i]])[0]

            predictions.append({
                "month": f"Month {i + 1}",
                "sales": round(float(predicted_value), 2)
            })

        return predictions