from fastapi import FastAPI
from backend_python.controller.workoutController import router
import uvicorn
from backend_python.settings import settings
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()
app.add_middleware(CORSMiddleware, 
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)

def run():
    uvicorn.run(app, host="0.0.0.0", port = settings.port)

if __name__ == "__main__":
    run()
