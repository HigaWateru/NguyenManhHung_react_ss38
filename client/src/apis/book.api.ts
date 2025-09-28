import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios'
import { type Book } from "../slices/bookSlice";

export const fetchData = createAsyncThunk('book/fetch', async() => {
    const response = await axios.get<Book[]>(`http://localhost:8080/books`)
    return response.data
})

export const addBook = createAsyncThunk('book/add', async(newBook: Book) => {
    const response = await axios.post<Book>(`http://localhost:8080/books`, newBook)
    return response.data
})

export const deleteBook = createAsyncThunk('book/delete', async(id: number) => {
    await axios.delete<Book>(`http://localhost:8080/books/${id}`)
    return id
})

export const editBook = createAsyncThunk('book/edit', async(book: Book) => {
    const response = await axios.put<Book>(`http://localhost:8080/books/${book.id}`, book)
    return response.data
})