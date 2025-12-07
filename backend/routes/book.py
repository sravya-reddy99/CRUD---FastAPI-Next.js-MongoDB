from bson import ObjectId
from fastapi import APIRouter, HTTPException
from config.db import test_books
from models.book import Book
from schemas.book import bookEntity, booksEntity

books_router = APIRouter()

@books_router.get("/", status_code=200)
async def get_all_books():
    books = await test_books.find().to_list(None)
    return booksEntity(books)

@books_router.get("/{id}", status_code=200)
async def get_book_by_id(id: str):
    book = await test_books.find_one({"_id": ObjectId(id)})
    if not book:
        raise HTTPException(status_code=404,detail="book not found")
    return bookEntity(book)
    
@books_router.post("/", status_code=201)
async def create_book(book: Book):
    response = await test_books.insert_one(dict(book))
    book = await test_books.find_one({"_id": response.inserted_id})
    return bookEntity(book)

@books_router.put("/{id}", status_code=200)
async def update_book(id: str, book: Book):
    await test_books.find_one_and_update({"_id": ObjectId(id)},{"$set": dict(book)})
    book = await test_books.find_one({"_id": ObjectId(id)})
    return bookEntity(book)

@books_router.delete("/{id}", status_code=204)
async def delete_book(id: str):
    book = await test_books.find_one_and_delete({"_id": ObjectId(id)})
    return bookEntity(book)