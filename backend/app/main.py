from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import tickets_router, stats_router, auth_router
import logging


logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)


logger = logging.getLogger(__name__)


app = FastAPI(title="Ticket API", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(tickets_router)
app.include_router(stats_router)
app.include_router(auth_router)


@app.get("/")
def root():
    return {"message": "Ticket API is running"}
