from fastapi import FastAPI, APIRouter, HTTPException
from app.models.person_model import PersonModel

router = APIRouter(
    prefix="/people",
    tags=["/people"])

# ------------------------------- People Data -------------------------------------------
people = {
    "general": PersonModel(
        name="Genghis Khan",
        description="Founder of the Mongol Empire, the largest contiguous empire in history.",
        era="Medieval",
        key_achievement="Unified the Mongol tribes and created the largest contiguous empire in history."
    ),
    "fighter": PersonModel(
        name="Muhammad Ali",
        description="Widely regarded as the most influential and famous boxer in history.",
        era="Modern",
        key_achievement="Three-time heavyweight world champion and global cultural icon."
    ),
    "musician": PersonModel(
        name="Michael Jackson",
        description="The best-selling music artist of all time, known globally as the King of Pop.",
        era="Modern",
        key_achievement="Revolutionized pop music and music videos, becoming the best-selling solo artist in history."
    ),
    "literature": PersonModel(
        name="William Shakespeare",
        description="The most influential writer in the English language and world literature.",
        era="Early Modern",
        key_achievement="Authored plays and sonnets that shaped English literature and drama worldwide."
    ),
    "philosophy": PersonModel(
        name="Socrates",
        description="Foundational figure of Western philosophy whose methods shaped critical thinking.",
        era="Ancient",
        key_achievement="Developed the Socratic method, forming the foundation of Western philosophical inquiry."
    )
}

# --------------------------------- Routers ---------------------------------

# Returns all categories stored
@router.get("/")
async def all():
    return {"Stored_Data": people}
 

# Adds a new historic category
@router.post('/add/{category}')
async def adding(person:PersonModel, category:str):
    if people.get(category.lower()):
        raise HTTPException(status_code=409, detail=f"Error Category:{category} already exists! ")
    people[category.lower()] = person
    return {"Succcess adding: ": person}


# Removes a category 
@router.delete('/delete/{category}')
async def delete(category: str):
    deleted_item = people.pop(category)
    return {"Success":f"{deleted_item.name} was removed successfully!!!"}


@router.put('/update/{category}')
async def update(category: str, person:PersonModel):
    if not people.get(category.lower()):
        raise HTTPException(status_code=404, detail=f"Error Category:{category} does not exists! ")
    old_data = people[category.lower()]
    people[category.lower()] = person
    return {"Success": f"New Changes: \n Removed from Category {category}: {old_data}"}


# Change the description
@router.patch('/description_change/{category}')
async def description_change(category: str, new_description: str):
    if not people.get(category.lower()):
        raise HTTPException(status_code=404, detail=f"Error Category:{category} does not exists! ")
    old_description = people[category.lower()].description

    if old_description == new_description:
        raise HTTPException(status_code=409, detail=f"Error Category: Exact description already exists for {category}! ")
    people[category.lower()].description = new_description
    return {"Success": f"New Changes: \n Removed Description from Category {category}: {new_description}"}

