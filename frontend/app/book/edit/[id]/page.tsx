import BookForm from "@/app/_components/BookForm";
import { getBookById } from "@/app/api/books";

export default async function EditPage({params}: {params: Promise<{ id: string }>}) {
    const {id} = await params
    const data =  await getBookById(id)
    const book = {id:data.id, title: data.title, author: data.author, price: data.price}
    
    return (
        <div>
            <h1 className="text-2xl font-bold mb-6"> Edit Book </h1>
            <BookForm book = {book}/>
        </div>
    )
}