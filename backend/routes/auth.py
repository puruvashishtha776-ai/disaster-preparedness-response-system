from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import sqlite3
import hashlib

router = APIRouter()


# -----------------------------
# Database setup
# -----------------------------

def get_db():
    conn = sqlite3.connect("users.db")
    conn.row_factory = sqlite3.Row
    return conn


def create_table():
    conn = get_db()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    """)

    conn.commit()
    conn.close()


create_table()


# -----------------------------
# Request models
# -----------------------------

class SignupData(BaseModel):
    name: str
    email: str
    password: str


class LoginData(BaseModel):
    email: str
    password: str


# -----------------------------
# Password hashing
# -----------------------------

def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()


# -----------------------------
# Signup
# -----------------------------

@router.post("/signup")
def signup(user: SignupData):

    conn = get_db()

    existing_user = conn.execute(
        "SELECT * FROM users WHERE email = ?",
        (user.email,)
    ).fetchone()

    if existing_user:
        conn.close()
        raise HTTPException(
            status_code=400,
            detail="Email already registered."
        )

    hashed_password = hash_password(user.password)

    conn.execute(
        """
        INSERT INTO users (name, email, password)
        VALUES (?, ?, ?)
        """,
        (user.name, user.email, hashed_password)
    )

    conn.commit()
    conn.close()

    return {
        "message": "User Registered"
    }


# -----------------------------
# Login
# -----------------------------

@router.post("/login")
def login(user: LoginData):

    conn = get_db()

    existing_user = conn.execute(
        "SELECT * FROM users WHERE email = ?",
        (user.email,)
    ).fetchone()

    conn.close()

    if not existing_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password."
        )

    hashed_password = hash_password(user.password)

    if existing_user["password"] != hashed_password:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password."
        )

    return {
        "message": "Login Successful",
        "name": existing_user["name"],
        "email": existing_user["email"]
    }