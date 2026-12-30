import os
from dotenv import load_dotenv
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), "..", "..", ".env"))

DATA_STORE = []

app = FastAPI()

origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/reset")
async def reset_data():
    global DATA_STORE
    DATA_STORE = []
    return {"message": "Data store reset"}

@app.post("/log_query")
async def log_query(request: Request):
    global DATA_STORE
    data = await request.json()
    DATA_STORE.append(data)
    return {"message": "Query logged"}

@app.get("/get_data")
async def get_data():
    global DATA_STORE
    return DATA_STORE

@app.post("/submit_data")
async def submit_data(request: Request):
    global DATA_STORE
    data = await request.json()
    DATA_STORE.append(data)
    return {"message": "Data submitted"}