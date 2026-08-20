from datetime import datetime, timezone, timedelta
from typing import Optional, List, Tuple
from sqlalchemy import select, func, or_, case, and_
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import HTTPException, status
from app.models import  TicketModel, TicketStatusModel, TicketPriorityModel
from app.schemas import TicketCreateSchemasPost, TicketPrioritySchemas, TicketStatusSchemas, TicketUpdateSchemas



async def create_ticket(db: AsyncSession, ticket_data: TicketCreateSchemasPost) -> TicketModel:
    now = datetime.now(timezone.utc)

    db_ticket = TicketModel(
        title=ticket_data.title,
        description=ticket_data.description,
        priority=ticket_data.priority.value,
        status=TicketStatusModel.NEW,
        created_at=now,
        updated_at=now
    )
    db.add(db_ticket)
    await db.commit()
    await db.refresh(db_ticket)
    return db_ticket


async def get_ticket(db: AsyncSession, ticket_id: int) -> Optional[TicketModel]:
    """Возвращает только активные заявки."""
    return await db.scalar(
        select(TicketModel).where(
            TicketModel.id == ticket_id,
            TicketModel.is_active == True
        )
    )


async def get_tickets(
    db: AsyncSession,
    status: TicketStatusSchemas | None = None,
    priority: TicketPrioritySchemas | None = None,
    search: str | None = None,
    sort_by: str = "created_at",
    order: str = "desc",
    page: int = 1,
    size: int = 10,
) -> Tuple[List[TicketModel], int]:
    """Возвращает только активные заявки."""
    # Базовый фильтр — только активные
    filters = [TicketModel.is_active == True]

    if status:
        filters.append(TicketModel.status == status.value)
    if priority:
        filters.append(TicketModel.priority == priority.value)
    if search:
        filters.append(
            or_(
                TicketModel.title.ilike(f"%{search}%"),
                TicketModel.description.ilike(f"%{search}%")
            )
        )

    # Сортировка
    if sort_by == "priority":
        priority_case = case(
            {TicketPriorityModel.HIGH: 3, TicketPriorityModel.NORMAL: 2, TicketPriorityModel.LOW: 1},
            value=TicketModel.priority
        )
        order_by_expr = priority_case.desc() if order == "desc" else priority_case.asc()
    else:
        order_by_expr = (
            TicketModel.created_at.desc() if order == "desc"
            else TicketModel.created_at.asc()
        )

    # Подсчёт общего количества (активных + фильтры)
    total = await db.scalar(
        select(func.count(TicketModel.id)).where(and_(*filters))
    ) or 0

    # Основной запрос с пагинацией
    query = (
        select(TicketModel)
        .where(and_(*filters))
        .order_by(order_by_expr)
        .offset((page - 1) * size)
        .limit(size)
    )
    result = await db.scalars(query)
    items = result.all()

    return items, total


async def update_ticket(
    db: AsyncSession,
    ticket_id: int,
    update_data: TicketUpdateSchemas
) -> TicketModel:
    """Обновляет поля title, description, priority (если заявка не DONE)."""
    db_ticket = await get_ticket(db, ticket_id)
    if not db_ticket:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Заявка не найдена")
    if db_ticket.status == TicketStatusModel.DONE:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Нельзя редактировать завершённую заявку")

    # Обновляем только переданные поля
    if update_data.title is not None:
        db_ticket.title = update_data.title
    if update_data.description is not None:
        db_ticket.description = update_data.description
    if update_data.priority is not None:
        db_ticket.priority = update_data.priority.value

    db_ticket.updated_at = datetime.now(timezone.utc)
    await db.commit()
    await db.refresh(db_ticket)
    return db_ticket


async def update_ticket_status(
    db: AsyncSession,
    ticket_id: int,
    new_status: TicketStatusSchemas
) -> TicketModel:
    db_ticket = await get_ticket(db, ticket_id)
    if not db_ticket:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Заявка не найдена")
    if db_ticket.status == TicketStatusModel.DONE:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Нельзя изменить статус завершённой заявки")

    db_ticket.status = new_status.value
    db_ticket.updated_at = datetime.now(timezone.utc)
    if new_status == TicketStatusModel.DONE:
        db_ticket.closed_at = datetime.now(timezone.utc)
    else:
        db_ticket.closed_at = None

    await db.commit()
    await db.refresh(db_ticket)
    return db_ticket


async def delete_ticket(db: AsyncSession, ticket_id: int) -> None:
    """Безопасное удаление (установка is_active = False)."""
    db_ticket = await get_ticket(db, ticket_id)
    if not db_ticket:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Заявка не найдена")
    if db_ticket.status == TicketStatusModel.DONE:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Нельзя удалить завершённую заявку")

    db_ticket.is_active = False
    await db.commit()


# --- Статистические запросы (только активные заявки) ---

async def get_priority_closed_stats(db: AsyncSession) -> dict:
    result = await db.execute(
        select(
            TicketModel.priority,
            func.count(TicketModel.id).label("count")
        )
        .where(
            TicketModel.status == TicketStatusModel.DONE,
            TicketModel.is_active == True
        )
        .group_by(TicketModel.priority)
    )
    stats = {row.priority.value: row.count for row in result.all()}
    # Заполняем нулями для отсутствующих приоритетов
    for p in TicketPriorityModel:
        if p.value not in stats:
            stats[p.value] = 0
    return stats


async def get_status_counts(db: AsyncSession) -> dict:
    result = await db.execute(
        select(
            TicketModel.status,
            func.count(TicketModel.id).label("count")
        )
        .where(TicketModel.is_active == True)
        .group_by(TicketModel.status)
    )
    stats = {row.status.value: row.count for row in result.all()}
    for s in TicketStatusModel:
        if s.value not in stats:
            stats[s.value] = 0
    return stats


async def get_total_count(db: AsyncSession) -> int:
    total = await db.scalar(
        select(func.count(TicketModel.id)).where(TicketModel.is_active == True)
    )
    return total or 0


async def get_closed_timeline(db: AsyncSession, days: int) -> List[dict]:
    since = datetime.now(timezone.utc) - timedelta(days=days)
    result = await db.execute(
        select(
            func.date(TicketModel.closed_at).label("date"),
            func.count(TicketModel.id).label("count")
        )
        .where(
            TicketModel.status == TicketStatusModel.DONE,
            TicketModel.closed_at >= since,
            TicketModel.is_active == True
        )
        .group_by(func.date(TicketModel.closed_at))
        .order_by(func.date(TicketModel.closed_at))
    )
    return [{"date": row.date.isoformat(), "count": row.count} for row in result.all()]