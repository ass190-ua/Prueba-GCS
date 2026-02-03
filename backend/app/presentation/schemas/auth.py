from pydantic import BaseModel

# [Feature: System] [Ticket: PAD-SYS-000-BE-T03]
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: str | None = None
