def bookEntity(item) -> dict:
    return {
        "id": str(item["_id"]),
        "title": item["title"],
        "author": item["author"],
        "price": item["price"]
    }

def booksEntity(items) -> list:
    return [bookEntity(item) for item in items]
