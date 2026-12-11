from fastapi import APIRouter

router = APIRouter()

@router.get("/alerts")
def get_alerts():
    return [
        {
            "type": "Flood",
            "severity": "High",
            "location": "Delhi"
        },
        {
            "type": "Cyclone",
            "severity": "Medium",
            "location": "Mumbai"
        }
    ]