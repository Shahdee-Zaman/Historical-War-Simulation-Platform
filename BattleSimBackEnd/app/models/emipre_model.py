from pydantic import BaseModel, Field
from typing import Annotated

class EmpireM(BaseModel):
    name: str
    years_lasted: int
    military_size: int # in thousands of troops
    military_strength: Annotated[int, Field(gt=0, le= 100)]
    naval_strength: Annotated[int, Field(gt=0, le= 100)]
    battles_won: int
    battles_lost: int

class ChatInput(BaseModel):
    input: str


class BattleSim(BaseModel):
    first_empire : int
    second_empire : int

class CriticModel(BaseModel):
    empire_id: int

class StatCompare(BaseModel):
    empire_1_id: int
    empire_2_id: int