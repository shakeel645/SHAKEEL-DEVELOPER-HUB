
import os
from pathlib import Path

from dotenv import load_dotenv
from pymongo import MongoClient

# Load .env from project root
ROOT_DIR = Path(__file__).resolve().parent.parent
load_dotenv(ROOT_DIR / ".env")

# MongoDB configuration
MONGO_URI = os.getenv(
    "MONGO_URI",
    "mongodb://localhost:27017/"
)

DATABASE_NAME = os.getenv(
    "DATABASE_NAME",
    "shakeel_portfolio"
)

# Connect to MongoDB
client = MongoClient(
    MONGO_URI,
    serverSelectionTimeoutMS=5000
)

# Select database and collection
database = client[DATABASE_NAME]
contact_collection = database["contacts"]


def check_database_connection():
    client.admin.command("ping")
    return True
