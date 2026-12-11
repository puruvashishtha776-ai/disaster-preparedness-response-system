from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.disasters import router as disaster_router
from routes.alerts import router as alert_router
from routes.contacts import router as contact_router
from routes.quiz import router as quiz_router
from routes.auth import router as auth_router

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(disaster_router)
app.include_router(alert_router)
app.include_router(contact_router)
app.include_router(quiz_router)
app.include_router(auth_router)

@app.get("/")
def home():
    return {"message": "Disaster Prep API is working!"}