from fastapi import APIRouter

router = APIRouter()

@router.get("/disasters")
def get_disasters():
    return [
        {"name": "Flood"},
        {"name": "Earthquake"},
        {"name": "Fire"},
        {"name": "Cyclone"}
    ]