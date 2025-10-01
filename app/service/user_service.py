from app.db.connection import db
from app.models.user import UserCreate, UserOut
from bson import ObjectId

async def create_user(user: UserCreate) -> UserOut:
    doc = user.dict()
    result = await db["users"].insert_one(doc)
    return UserOut(id=str(result.inserted_id), email=user.email)
