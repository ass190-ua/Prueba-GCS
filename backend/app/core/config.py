from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional

# [Feature: System] [Ticket: PAD-SYS-000-DB-T02]
class Settings(BaseSettings):
    PROJECT_NAME: str = "Padel Reservation API"
    
    # Database
    POSTGRES_USER: str = "user"
    POSTGRES_PASSWORD: str = "password"
    POSTGRES_SERVER: str = "localhost"
    POSTGRES_PORT: int = 5432
    POSTGRES_DB: str = "padel_db"
    DATABASE_URL: Optional[str] = None

    # JWT
    SECRET_KEY: str = "dev_secret" # Should be loaded from env in prod
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    model_config = SettingsConfigDict(
        env_file=".env",
        env_ignore_empty=True,
        extra="ignore"
    )

    def compute_database_url(self) -> str:
        if self.DATABASE_URL:
            return self.DATABASE_URL
        return f"postgresql+psycopg://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}@{self.POSTGRES_SERVER}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"

settings = Settings()
settings.DATABASE_URL = settings.compute_database_url()
