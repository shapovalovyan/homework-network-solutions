from collections.abc import AsyncGenerator
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import AsyncSessionLocal
from fastapi import HTTPException, status
from app.schemas import LoginSchemasPost


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        yield session




async def get_current_admin(login: LoginSchemasPost) -> LoginSchemasPost:
    if login.username != "admin" or login.password != "admin":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Неверные учётные данные")
    return login