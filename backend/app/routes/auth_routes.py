from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


# -----------------------------
# Request Models
# -----------------------------

class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str


class LoginRequest(BaseModel):
    email: str
    password: str


# -----------------------------
# Dummy Database
# -----------------------------

users = []


# -----------------------------
# Register API
# -----------------------------

@router.post("/register")
def register_user(user: RegisterRequest):

    # Check Existing User
    for existing_user in users:

        if existing_user["email"] == user.email:

            raise HTTPException(
                status_code=400,
                detail="Email already exists"
            )

    new_user = {
        "name": user.name,
        "email": user.email,
        "password": user.password
    }

    users.append(new_user)

    return {
        "message": "User Registered Successfully"
    }


# -----------------------------
# Login API
# -----------------------------

@router.post("/login")
def login_user(user: LoginRequest):

    for existing_user in users:

        if (
            existing_user["email"] == user.email and
            existing_user["password"] == user.password
        ):

            return {
                "access_token": "dummy_token",
                "token_type": "bearer"
            }

    raise HTTPException(
        status_code=401,
        detail="Invalid Email or Password"
    )