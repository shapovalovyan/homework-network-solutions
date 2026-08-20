from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.dependencies import get_db
from app import crud
from app.logger import logger


router = APIRouter(prefix="/stats", tags=["stats"])


@router.get("/priority-closed")
async def get_priority_closed_stats(db: AsyncSession = Depends(get_db)):
    """Статистика закрытых заявок по приоритетам."""
    result = await crud.get_priority_closed_stats(db)
    logger.info(f"Запрошена статистика закрытых заявок по приоритетам: {result}")
    return result

@router.get("/status-counts")
async def get_status_counts(db: AsyncSession = Depends(get_db)):
    """Количество заявок по статусам."""
    result = await crud.get_status_counts(db)
    logger.info(f"Запрошена статистика по статусам: {result}")
    return result

@router.get("/total-count")
async def get_total_count(db: AsyncSession = Depends(get_db)):
    """Общее количество всех заявок."""
    total = await crud.get_total_count(db)
    logger.info(f"Запрошено общее количество заявок: {total}")
    return {"total": total}

@router.get("/closed-timeline")
async def get_closed_timeline(
    days: int = Query(30, ge=1),
    db: AsyncSession = Depends(get_db),
):
    """График закрытых заявок за последние N дней."""
    result = await crud.get_closed_timeline(db, days)
    logger.info(f"Запрошен график закрытых заявок за {days} дней, получено {len(result)} записей")
    return result