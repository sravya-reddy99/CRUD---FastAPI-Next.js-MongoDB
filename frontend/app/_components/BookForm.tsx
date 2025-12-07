"use client"
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Link from "next/link";
import { useState } from "react";
import { addBook, updateBook } from "../api/books";
import { useRouter } from "next/navigation";
import { BookType } from "../_types/BookType";

export default function BookForm(props: {book: BookType}) {
    const router = useRouter()
    const [book, setBook] = useState({title:props.book.title, author:props.book.author, price:props.book.price})


    const handleClick = async (e: { preventDefault: () => void; }) => {
        e.preventDefault()
        if (!book.title || !book.author || !book.price) {
            alert("All fields are required")
            return
        }
        if (props.book.id) {
            const data = await updateBook(props.book.id, book)
            if (data) {
                router.push("/")
            }
        }
        else {
            const data = await addBook(book)
            if (data) {
                router.push("/")
            }
        }
    }
  return (
    <>
      <form className='flex flex-col gap-3'>
        <TextField
        helperText="Please enter title"
        id="demo-helper-text-aligned"
        label="Title" 
        value={book.title}
        onChange={(e) => {setBook({...book, title:e.target.value})}}
        />
        <TextField
        helperText="Please enter author name"
        id="demo-helper-text-aligned"
        label="Author Name"
        value = {book.author}
        onChange = {(e) => {setBook({...book, author: e.target.value})}}
        />
        <TextField
        helperText="Please enter price"
        id="demo-helper-text-aligned"
        label="Price"
        value = {book.price}
        onChange = {(e) => {setBook({...book, price: Number(e.target.value)})}}
        />
        <div className="flex justify-end gap-3">
            <Button variant="contained" onClick={handleClick}>Submit</Button>
            <Link href= {'/'}><Button variant="outlined">Cancel</Button></Link>
        </div>
      </form>
    </>
  );
}
