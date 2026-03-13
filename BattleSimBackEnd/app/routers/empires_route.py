import random
from typing import Any
from fastapi import FastAPI, APIRouter, HTTPException
from langchain_classic.chains.conversation.base import ConversationChain
from pydantic import BaseModel
from app.models.emipre_model import BattleSim, CriticModel, EmpireM, ChatInput, StatCompare
from app.services.chromadb_service import get_vector_store, search
from app.services.langchain import battle_chain, memory_chain, empire_critic, sim_chain

chain = memory_chain()
battle = battle_chain()
sim = sim_chain()
critic = empire_critic()


router = APIRouter(
    prefix="/empires",
    tags=["Empires"]
)

empires = {
    1 : EmpireM(
        name = 'Roman Empire',
        years_lasted = 500,
        military_size = 600,
        military_strength = 65,
        naval_strength = 90,
        battles_won= 250,
        battles_lost= 75
    ),

    2: EmpireM(
        name='Mongol Empire',
        years_lasted=160,
        military_size=300,
        military_strength=90,
        naval_strength=70,
        battles_won=180,
        battles_lost=20
    ),

    3: EmpireM(
        name='Ottoman Empire',
        years_lasted=600,
        military_size=500,
        military_strength=75,
        naval_strength=85,
        battles_won=220,
        battles_lost=90
    ),

    4: EmpireM(
        name='British Empire',
        years_lasted=400,
        military_size=1000,
        military_strength=80,
        naval_strength=95,
        battles_won=300,
        battles_lost=120
    ),

    5: EmpireM(
        name='Achaemenid Empire',
        years_lasted=220,
        military_size=850,
        military_strength=60,
        naval_strength=80,
        battles_won=140,
        battles_lost=60
    ),

    6: EmpireM(
        name='Spanish Empire',
        years_lasted=300,
        military_size=600,
        military_strength=70,
        naval_strength=85,
        battles_won=160,
        battles_lost=100
    ),

    7: EmpireM(
        name='Qing Dynasty',
        years_lasted=270,
        military_size=1000,
        military_strength=55,
        naval_strength=88,
        battles_won=130,
        battles_lost=110
    )
}
class Unit(BaseModel):
    type: str
    description: str

class Stats(BaseModel):
    cavalry: int
    naval: int
    military: int

class BattleRequest(BaseModel):
    enemy: Unit
    ally: Unit
    stats: Stats

@router.post('/history_chat')
async def history_chat(query: ChatInput) -> dict[str,Any]:
    return chain.invoke({"input": query.input})

# Retrieve all empires
@router.get('/')
async def retrieve_empires():
    return empires

@router.post('/empire-analysis')
async def empire_analysis(user_input: CriticModel):
    empire = empires.get(user_input.empire_id)
    if not empire:
        raise HTTPException(status_code=404, detail="The empire ID does not exist! Please try again.")
    response = critic.invoke({"empire": empire.model_dump()})
    return response.content

@router.post('/stat-comparision')
async def stat_comparision(query: StatCompare):
    empire_1 = empires.get(query.empire_1_id)
    empire_2 = empires.get(query.empire_2_id)

    if not empire_1 or not empire_2:
        raise HTTPException(status_code=404, detail="Two empires are required!")

    return {
        "empire_1": empire_1.model_dump(),
        "empire_2": empire_2.model_dump(),
        "comparison": {
            "military_size": empire_1.military_size - empire_2.military_size,
            "military_strength": empire_1.military_strength - empire_2.military_strength,
            "naval_strength": empire_1.naval_strength - empire_2.naval_strength,
            "win_rate_1": f'{empire_1.battles_won / max(empire_1.battles_won + empire_1.battles_lost, 1)*100:.2f}%',
            "win_rate_2": f'{empire_2.battles_won / max(empire_2.battles_won + empire_2.battles_lost, 1)*100:.2f}%',
        }
    }

@router.post('/battle_sim')
async def battle_sim(kingdoms: BattleSim):
    first_empire = empires.get(kingdoms.first_empire)
    second_empire = empires.get(kingdoms.second_empire)
    if not first_empire or not second_empire:
        raise HTTPException(status_code=404, detail="Two empires are required!")
    first_empire_tactic = search(first_empire.name, 21)
    second_empire_tactic = search(second_empire.name, 21)

    return battle.invoke({"first_empire": first_empire.model_dump(),
                   "second_empire": second_empire.model_dump(),
                   "first_empire_tactics": first_empire_tactic,
                   "second_empire_tactics": second_empire_tactic}).content

@router.post("/tactics-battle")
async def tactics_battle(data: BattleRequest):
    random_empire = random.choice(list(empires.values()))

    result = sim.invoke({
        "ally_type": data.ally.type,
        "ally_description": data.ally.description,
        "enemy_type": data.enemy.type,
        "enemy_description": data.enemy.description,
        "ally_cavalry": data.stats.cavalry,
        "ally_naval": data.stats.naval,
        "ally_military": data.stats.military,
        "enemy_cavalry": random_empire.military_strength,
        "enemy_naval": random_empire.naval_strength,
        "enemy_military": random_empire.military_size,
    })

    return {"result": result.content}


    # Find any empires refrenced within the user's query
    # referenced = [e for e in empires.values() if e.name.lower() in query.lower()]
    # if referenced:
    #     query = "Current Empires Mentioned: \n" + "\n".join(f'{e}' for e in referenced) + "\n".join(f'query')
