import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { addBook, deleteBook, editBook, fetchData } from "../apis/book.api"

export interface Book {
    id: number
    title: string
    author: string
    year: number
    category: string
}

interface BookState {
    list: Book[]
    loading: boolean
    search: string
    categorySearch: string
    sort: 'A-Z' | 'Z-A' | 'yearUp' | 'yearDown'
}
const initialState: BookState = {
    list: [],
    loading: false,
    search: '',
    categorySearch: 'all',
    sort: 'A-Z'
}

const bookSlice = createSlice({
    name: 'book',
    initialState,
    reducers: {
        setSearch: (state, action: PayloadAction<string>) => {
            state.search = action.payload
        },
        setCategoryFilter: (state, action: PayloadAction<string>) => {
            state.categorySearch = action.payload
        },
        setSort: (state, action: PayloadAction<'A-Z' | 'Z-A' | 'yearUp' | 'yearDown'>) => {
            state.sort = action.payload
        }
    },
    extraReducers: builder => {
        builder
            .addCase(fetchData.pending, state => {
                state.loading = true
            })
            .addCase(fetchData.fulfilled, (state, action: PayloadAction<Book[]>) => {
                state.loading = false
                state.list = action.payload
            })
            .addCase(fetchData.rejected, state => {
                state.loading = false
            })

            .addCase(addBook.fulfilled, (state, action: PayloadAction<Book>) => {
                state.list.push(action.payload)
            })
            .addCase(deleteBook.fulfilled, (state, action: PayloadAction<number>) => {
                state.list = state.list.filter(book => book.id !== action.payload)
            })
            .addCase(editBook.fulfilled, (state, action: PayloadAction<Book>) => {
                const index = state.list.findIndex(book => book.id === action.payload.id)
                if(index !== -1) state.list[index] = action.payload
            })
    }
})

export default bookSlice.reducer
export const {setSearch, setCategoryFilter, setSort} = bookSlice.actions