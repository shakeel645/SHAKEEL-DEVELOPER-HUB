
import os
import secrets
from datetime import datetime, timezone

from bson import ObjectId
from bson.errors import InvalidId
from fastapi import APIRouter, HTTPException, Header
from pymongo.errors import PyMongoError

from database import contact_collection, check_database_connection
from models import ContactMessage

router = APIRouter()

ADMIN_API_KEY = os.getenv("ADMIN_API_KEY")


# =====================================
# 1. DATABASE HEALTH CHECK
# =====================================

@router.get("/api/health")
def health_check():

    try:
        check_database_connection()

        return {
            "status": "success",
            "message": "Backend and MongoDB connected!"
        }

    except PyMongoError:

        raise HTTPException(
            status_code=503,
            detail="MongoDB connection failed"
        )


# =====================================
# 2. CONTACT FORM - SAVE MESSAGE
# =====================================

@router.post("/api/contact")
def create_contact(contact: ContactMessage):

    try:
        check_database_connection()

        contact_data = contact.model_dump()

        contact_data["created_at"] = datetime.now(timezone.utc)

        result = contact_collection.insert_one(contact_data)

        return {
            "status": "success",
            "message": "Your message was saved successfully!",
            "id": str(result.inserted_id)
        }

    except PyMongoError:

        raise HTTPException(
            status_code=503,
            detail="Database unavailable. Please try again later."
        )


# =====================================
# 3. ADMIN AUTHENTICATION
# =====================================

def verify_admin(x_admin_key: str = Header(default=None)):

    if not ADMIN_API_KEY:
        raise HTTPException(
            status_code=503,
            detail="Admin API key is not configured."
        )

    if (
        not x_admin_key
        or not secrets.compare_digest(x_admin_key, ADMIN_API_KEY)
    ):
        raise HTTPException(
            status_code=401,
            detail="Unauthorized. Invalid admin key."
        )

    return True


# =====================================
# 4. ADMIN - VIEW CONTACT MESSAGES
# =====================================

@router.get("/api/admin/contacts")
def get_contact_messages(
    authenticated: bool = Header(default=False, include_in_schema=False),
    x_admin_key: str = Header(default=None)
):

    verify_admin(x_admin_key)

    try:
        messages = contact_collection.find().sort(
            "created_at", -1
        ).limit(100)

        result = []

        for message in messages:

            result.append({
                "id": str(message["_id"]),
                "name": message.get("name", ""),
                "email": message.get("email", ""),
                "subject": message.get("subject", ""),
                "message": message.get("message", ""),
                "created_at": (
                    message["created_at"].isoformat()
                    if message.get("created_at")
                    else None
                )
            })

        return {
            "status": "success",
            "total": len(result),
            "messages": result
        }

    except PyMongoError:

        raise HTTPException(
            status_code=503,
            detail="Unable to retrieve messages."
        )


# =====================================
# 5. ADMIN - DELETE CONTACT MESSAGE
# =====================================

@router.delete("/api/admin/contacts/{message_id}")
def delete_contact_message(
    message_id: str,
    x_admin_key: str = Header(default=None)
):

    verify_admin(x_admin_key)

    try:
        object_id = ObjectId(message_id)

        result = contact_collection.delete_one({
            "_id": object_id
        })

        if result.deleted_count == 0:
            raise HTTPException(
                status_code=404,
                detail="Contact message not found."
            )

        return {
            "status": "success",
            "message": "Contact message deleted successfully."
        }

    except InvalidId:

        raise HTTPException(
            status_code=400,
            detail="Invalid message ID."
        )

    except PyMongoError:

        raise HTTPException(
            status_code=503,
            detail="Unable to delete message."
        )
