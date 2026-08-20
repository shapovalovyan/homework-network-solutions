from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app import crud
from app.logger import logger 
from app.dependencies import get_current_admin, get_db
from app.schemas import (
    LoginSchemasPost, 
    PaginatedResponseSchemas, 
    TicketSchemasGet, 
    TicketSchemas, 
    TicketCreateSchemasPost, 
    TicketStatusSchemas, 
    TicketPrioritySchemas, 
    TicketUpdateSchemas, 
    TicketUpdateStatusSchemas,
    TicketSortFieldsSchemas

)


router = APIRouter(prefix="/tickets", tags=["tickets"])


@router.post("/", response_model=TicketSchemas, status_code=201)
async def create_ticket(
    ticket: TicketCreateSchemasPost,
    db: AsyncSession = Depends(get_db),
):
    """Создание новой заявки."""
    result = await crud.create_ticket(db, ticket)
    logger.info(f"Создана заявка id={result.id} title='{result.title}'")
    return result

@router.get("/", response_model=TicketSchemasGet)
async def get_all_tickets(
    status: TicketStatusSchemas | None = Query(None, description="Фильтр по статусу"),
    priority: TicketPrioritySchemas | None = Query(None, description="Фильтр по приоритету"),
    search: str | None = Query(None, description="Поиск по title/description"),
    sort_by: TicketSortFieldsSchemas = Query(TicketSortFieldsSchemas.CREATED_AT, description="Поле сортировки: created_at или priority"),
    order: str = Query("desc", description="Порядок: asc или desc"),
    page: int = Query(1, ge=1, description="Номер страницы"),
    size: int = Query(10, ge=1, le=100, description="Количество на странице"),
    db: AsyncSession = Depends(get_db),
):
    """Получение списка заявок с фильтрацией, поиском, сортировкой и пагинацией."""
    sort_by_value = sort_by.value

    items, total = await crud.get_tickets(
        db, status, priority, search, sort_by_value, order, page, size
    )
    pages = (total + size - 1) // size if size else 0

    items_schemas = [TicketSchemas.model_validate(item) for item in items]

    return TicketSchemasGet(
        items=items_schemas,
        total=total,
        page=page,
        size=size,
        pages=pages,
    )


@router.patch("/{ticket_id}", response_model=TicketSchemas)
async def update_ticket(
    ticket_id: int,
    update_data: TicketUpdateSchemas,
    db: AsyncSession = Depends(get_db),
):
    """Обновление полей заявки (title, description, priority)."""
    logger.info(f"Обновлена заявка id={ticket_id}, изменены поля: {update_data.dict(exclude_unset=True)}")
    return await crud.update_ticket(db, ticket_id, update_data)


@router.patch("/{ticket_id}/status", response_model=TicketSchemas)
async def update_status(
    ticket_id: int,
    status_data: TicketUpdateStatusSchemas,
    db: AsyncSession = Depends(get_db),
):
    """Обновление полей заявки (title, description, priority)."""
    logger.info(f"Изменён статус заявки id={ticket_id} на {status_data.status.value}")
    return await crud.update_ticket_status(db, ticket_id, status_data.status)


@router.delete("/{ticket_id}", status_code=204)
async def delete_ticket(
    ticket_id: int,
    _admin: LoginSchemasPost = Depends(get_current_admin),
    db: AsyncSession = Depends(get_db)
):
    """Удаление заявки (только админом, нельзя удалить завершённую)."""
    logger.info(f"Удалена заявка id={ticket_id} (админ {admin.username})")
    
    await crud.delete_ticket(db, ticket_id)
    return None