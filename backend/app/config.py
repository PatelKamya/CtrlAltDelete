from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql://ctrlalt:ctrlalt@localhost:5433/ctrlaltdelete"
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    class Config:
        env_file = ".env"


settings = Settings()
