from pydantic import BaseModel
from typing import Optional


class ErrorResponse(BaseModel):
    detail: str
    error_code: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "detail": "Invalid credentials",
                "error_code": "AUTH_FAILED",
            }
        }


class HealthResponse(BaseModel):
    status: str = "ok"
    version: str = "v1"
