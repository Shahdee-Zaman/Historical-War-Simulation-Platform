from typing import Any
from fastapi import APIRouter
from pydantic import BaseModel

from app.services.chromadb_service import get_all, ingest_battle_tactics, ingest_tactic, noscore_search, random_tactics, search


router = APIRouter(
    prefix="/vector",
    tags=['/vector']
)
class GameIngestion(BaseModel):
    type: str
    description: str


class SiegeIngestion(BaseModel):
    description: str
    empire: str

class SimilaritySearch(BaseModel):
    query:str
    k: int = 3

@router.get('/all')
async def all_tactics():
    return get_all()


@router.get('/all_battle')
async def all_battle_tactics():
    return get_all('game_tactics')


@router.post('/random')
async def random(amount:int = 3):
    return random_tactics(amount= amount, collection='game_tactics')

@router.post('/ingest-tactics')
async def game_tactic(game_tactic:list[GameIngestion]) -> dict[str, Any]:
    tactics = ingest_battle_tactics([tactic.model_dump() for tactic in game_tactic])
    return {"New Tactics": tactics}   

@router.post('/ingest-siege-tactic')
async def siege_tactic(siege_tactic:list[SiegeIngestion]) -> dict[str, Any]:
    tactics = ingest_tactic([siege.model_dump() for siege in siege_tactic])
    return {"New Tactics": tactics}

@router.post('/search')
async def vector_search(input:SimilaritySearch):
    return search(input.query, input.k)
@router.post('/no_score_search')
async def no_score_vector_search(input:SimilaritySearch):
    return noscore_search(input.query, input.k)