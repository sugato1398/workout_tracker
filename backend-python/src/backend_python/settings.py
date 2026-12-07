from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    port:int = 8082
    database_url:str
    debug:bool = True

    model_config = {"env_file":".env", "env_file_encoding":"utf-8"}

settings = Settings()