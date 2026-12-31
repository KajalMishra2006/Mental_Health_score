import pickle
import joblib
import pandas as pd
from model.prediction_response import PredictionResponse

model = joblib.load('model/Mental_Health_Model.pkl')

def predict_output(user_data: dict):
    input = pd.DataFrame([user_data])
    prediction = model.predict(input)[0]
    prediction = round(prediction,4)
    return PredictionResponse(
        predicted_mental_health=prediction
        )
        
