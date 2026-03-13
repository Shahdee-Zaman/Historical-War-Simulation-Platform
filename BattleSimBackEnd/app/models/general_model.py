from pydantic import BaseModel, Field
from typing import Annotated

class GeneralModel(BaseModel):
    name: Annotated[str, Field(min_length=3)]
    empire: str
    description: str