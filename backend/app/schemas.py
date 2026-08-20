from datetime import datetime
from enum import Enum
from typing import Generic, TypeVar, List


from pydantic import BaseModel, Field, field_validator, ConfigDict



T = TypeVar('T')


class PaginatedResponseSchemas(BaseModel, Generic[T]):
    items: List[T]
    total: int
    page: int
    size: int
    pages: int



class TicketSortFieldsSchemas(str, Enum):
    CREATED_AT = "created_at"
    PRIORITY = "priority"


class TicketStatusSchemas(Enum):
    NEW = "new"
    IN_PROGRESS = "in_progress"
    DONE = "done"

class TicketPrioritySchemas(Enum):
    LOW = "low"
    NORMAL = "normal"
    HIGH = "high"

class TicketBaseSchemas(BaseModel):
    title: str = Field(..., min_length=3, max_length=120)
    description: str | None = Field(None, max_length=1000)
    priority: TicketPrioritySchemas = TicketPrioritySchemas.NORMAL

    @field_validator('title')
    def title_not_empty(cls, v):
        if not v.strip():
            raise ValueError('title не может быть пустым')
        return v

class TicketCreateSchemasPost(TicketBaseSchemas):
    pass

class TicketUpdateStatusSchemas(BaseModel):
    status: TicketStatusSchemas

class TicketSchemas(TicketBaseSchemas):
    id: int
    status: TicketStatusSchemas
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)



class TicketSchemasGet(BaseModel):
    items: list[TicketSchemas]
    total: int
    page: int
    size: int
    pages: int

class LoginSchemasPost(BaseModel):
    username: str
    password: str


class TicketUpdateSchemas(BaseModel):
    title: str | None = Field(None, min_length=3, max_length=120)
    description: str | None = Field(None, max_length=1000)
    priority: TicketPrioritySchemas | None = None

    @field_validator('title')
    def title_not_empty(cls, v):
        if v is not None and not v.strip():
            raise ValueError('title не может быть пустым')
        return v

    def has_fields(self) -> bool:
        """Проверяет, что хотя бы одно поле передано для обновления."""
        return any(getattr(self, field) is not None for field in ['title', 'description', 'priority'])