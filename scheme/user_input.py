from pydantic import BaseModel, Field, field_validator,computed_field
from typing import Annotated, Optional,Literal

top_countries = ['Other', 'India','USA','Canada','Australia','UK','Germany','Mexico','Turkey','France']

class User_input(BaseModel):
    Age : Annotated[int,Field(...,gt=1,lt=150,description='age of students')]
    Gender : Annotated[Literal['Male','Female'],Field(...,description='Gender of Student')]                  
    country : Annotated[str,Field(...,description='country of student')]               
    Academic_Level : Annotated[Literal['High School','Undergraduate','Graduate'],Field(...,description='Academic status')]          
    Most_Used_Platform : Annotated[Literal['Instagram','TikTok','Facebook','LinkedIn','YouTube','Twitter','Snapchat','WhatsApp','LINE','VKontakte','KakaoTalk','WeChat'],Field(...,description='Mostly used platform by student')]
    Purpose_Of_Use : Annotated[Literal['Entertainment','Education','Networking','News'],Field(...,description='purpose of use')]        
    Avg_Daily_Usage_Hours : Annotated[float,Field(...,gt=0,lt=24,description='Average daily usage in hour')]  
    Daily_Unlocks : Annotated[int,Field(...,ge=0,description='Number of times Phone Unclock')]          
    Study_Hours : float = Field(...,ge=0,le=24,description='Study hours')           
    Physical_Activity_Hours : float = Field(...,ge=0,le=24,description='Study hours')    
    Sleep_Hours_Per_Night : float = Field(...,ge=0,le=24,description='Sleep hours')    
    Stress_Level :  Annotated[Literal['Low','Medium','High','Very High'],Field(...,description='Stress level')] 
    
    @computed_field
    @property
    def group_country(self) -> str:
        if self.country in top_countries:
            return self.country
        else:
            return 'Other'
    
    
    
    
    
           
 
    
