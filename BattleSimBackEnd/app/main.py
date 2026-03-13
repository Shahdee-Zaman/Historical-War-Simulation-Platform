from starlette.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException, APIRouter
from app.routers import empires_route, general_route, people_route, vectors_route


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], # React Frontend
    allow_methods=["*"], # allow all HTTP methods (GET, POST, etc)
    allow_headers=["*"] # allow all headers (Auth tokens, content type, etc)
)

origins = ["http://localhost"]

app.include_router(people_route.router)
app.include_router(vectors_route.router)
app.include_router(empires_route.router)
app.include_router(general_route.router)



@app.get('/')
async def welcome():
    return {'WELCOME': 'HELLO THERE!!!'}