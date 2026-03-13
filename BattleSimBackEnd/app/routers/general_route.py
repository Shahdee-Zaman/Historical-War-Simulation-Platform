from fastapi import FastAPI, APIRouter, HTTPException
from app.models.general_model import GeneralModel

router = APIRouter(
    prefix="/general",
    tags=["/general"])

generals = {
    0: GeneralModel(
        name="Julius Caesar",
        empire="Roman Empire",
        description="Roman general and statesman who expanded Roman territory through the Gallic Wars and played a central role in the transformation of the Republic into an imperial system."
    ),
    1: GeneralModel(
        name="Genghis Khan",
        empire="Mongol Empire",
        description="Founder and supreme commander who united the Mongol tribes and established the largest contiguous land empire in history."
    ),
    2: GeneralModel(
        name="Mehmed II",
        empire="Ottoman Empire",
        description="Ottoman ruler and military leader best known for capturing Constantinople in 1453 and solidifying imperial dominance."
    ),
    3: GeneralModel(
        name="Horatio Nelson",
        empire="British Empire",
        description="Legendary naval commander celebrated for decisive victories during the Napoleonic Wars, especially at Trafalgar."
    ),
    4: GeneralModel(
        name="Cyrus the Great",
        empire="Achaemenid Empire",
        description="Founder of the Achaemenid Empire who built one of the largest empires of the ancient world through strategic conquest and governance."
    ),
    5: GeneralModel(
        name="Hernán Cortés",
        empire="Spanish Empire",
        description="Conquistador who led the expedition that resulted in the fall of the Aztec Empire and expanded Spanish influence in the Americas."
    ),
    6: GeneralModel(
        name="Kangxi Emperor",
        empire="Qing Dynasty",
        description="Long-reigning emperor who personally directed major military campaigns that secured and expanded imperial borders."
    )
}


# Returns all categories stored
@router.get("/")
async def all():
    return {"Stored_Generals": generals}

@router.put("/update/{general_id}")
async def update(general_id: int, general: GeneralModel):
    if general_id not in generals:
        raise HTTPException(status_code=404, detail="General not found")
    old_data = generals[general_id]
    generals[general_id] = general
    return {"Success": f"Updated General {old_data.name}: {old_data}"}

