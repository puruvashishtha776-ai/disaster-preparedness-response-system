from fastapi import APIRouter

router = APIRouter()

@router.get("/contacts")
def contacts():
    return {
        "Police":100,
        "Fire":101,
        "Ambulance":102,
        "Disaster Helpline":108
    }