from fastapi import FastAPI
from routes.book import books_router
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()
app.include_router(books_router, prefix="/books", tags=["Books"])

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:3000"],
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"]
)