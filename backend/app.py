
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes import router

app = FastAPI(
    title="Shakeel Developer Hub API",
    description="Portfolio backend powered by Python, FastAPI and MongoDB",
    version="1.0.0"
)

# Allow frontend development server
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "http://127.0.0.1:5501",
        "http://localhost:5501"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routes
app.include_router(router)


@app.get("/")
def home():
    return {
        "message": "Welcome to Shakeel Developer Hub API",
        "status": "running"
    }
