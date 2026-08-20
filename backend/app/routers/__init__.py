from .tickets import router as tickets_router
from .stats import router as stats_router
from .auth import router as auth_router


__all__ = [
    'tickets_router',
    'stats_router',
    'auth_router'
]