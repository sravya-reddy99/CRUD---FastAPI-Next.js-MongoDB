import axios from "axios"
import { BookType } from "../_types/BookType"

export async function getAllBooks() {
    try {
        const response = await axios.get('http://localhost:8000/books')
        return response.data
    }
    catch (error){
        console.log(error)
    }
}

export async function getBookById(id:string) {
    try {
        const response = await axios.get(`http://localhost:8000/books/${id}`)
        return response.data
    }
    catch (error){
        console.log(error)
    }
}

export async function addBook(book: BookType) {
    try {
        const response = await axios.post(`http://localhost:8000/books/`,book)
        return response.data
    }
    catch (error){
        console.log(error)
    }
}

export async function updateBook(id:string, book: BookType) {
    try {
        const response = await axios.put(`http://localhost:8000/books/${id}`,book)
        return response.data
    }
    catch (error){
        console.log(error)
    }
}

export async function deleteBooK(id:string | undefined) {
    try {
        const response = await axios.delete(`http://localhost:8000/books/${id}`)
        return response.data
    }
    catch (error){
        console.log(error)
    }
}