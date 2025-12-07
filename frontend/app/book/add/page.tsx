import BookForm from "@/app/_components/BookForm";

export default function AddPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-6"> Add Book </h1>
            <BookForm book = {{id: "", title: "", author: "", price: 0}}/>
        </div>
    )
}