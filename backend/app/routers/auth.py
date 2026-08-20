from fastapi import APIRouter, HTTPException, status

from app.logger import logger
from app.schemas import LoginSchemasPost


router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login")
async def login(data: LoginSchemasPost):
    """Аутентификация администратора."""
    if data.username == "admin" and data.password == "admin":
        logger.info(f"Успешный вход администратора: {data.username}")
        return {"authenticated": True, "message": "Успешный вход", "username": data.username}
    
    logger.warning(f"Неудачная попытка входа: username='{data.username}'")
    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Неверное имя пользователя или пароль",
    )