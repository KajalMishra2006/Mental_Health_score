import joblib
from fastapi import FastAPI
# conect backend and frontend
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware

from scheme.user_input import User_input
from fastapi.responses import JSONResponse
from model.prediction import predict_output
from model.prediction_response import PredictionResponse


model = joblib.load('model/Mental_Health_Model.pkl')

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Replace with frontend URL after deployment
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def greet():
    return {"message": "Mental Health Prediction API is running!"}

@app.post('/predict',response_model = PredictionResponse)
def predict(data : User_input):
    input_data = {
        'Age': data.Age,
        'Gender': data.Gender,
        'Country': data.country,
        'Academic_Level': data.Academic_Level,
        'Most_Used_Platform': data.Most_Used_Platform,
        'Purpose_Of_Use': data.Purpose_Of_Use,
        'Avg_Daily_Usage_Hours' : data.Avg_Daily_Usage_Hours,
        'Daily_Unlocks' : data.Daily_Unlocks,
        'Study_Hours' : data.Study_Hours,
        'Physical_Activity_Hours': data.Physical_Activity_Hours,
        'Sleep_Hours_Per_Night' : data.Sleep_Hours_Per_Night,
        'Stress_Level' : data.Stress_Level,
    }
    
    prediction = predict_output(input_data)
    return prediction
    
    

    



