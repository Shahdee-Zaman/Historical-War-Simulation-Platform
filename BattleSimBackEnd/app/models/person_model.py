from pydantic import BaseModel, Field
from typing import Annotated

class PersonModel(BaseModel):
    name: Annotated[str, Field(min_length=3)]
    description: str | None
    era: str | None
    key_achievement: str | None