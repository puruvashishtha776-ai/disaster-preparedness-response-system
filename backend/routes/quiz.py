from fastapi import APIRouter

router = APIRouter()

@router.get("/quiz")
def quiz():

    return {
        "question":"What should you do during an earthquake?",
        "options":[
            "Run outside",
            "Stand near windows",
            "Drop, Cover and Hold",
            "Use elevators"
        ]
    }