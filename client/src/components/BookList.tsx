import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../stores'
import { deleteBook, editBook, fetchData } from '../apis/book.api'
import { Create, Delete } from '@mui/icons-material'
import { Modal } from 'antd'
import { TextField } from '@mui/material'

export default function BookList() {
  const bookReducer = useSelector((state: RootState) => state.bookSlice)
  const dispatch = useDispatch<AppDispatch>()

  const [formModal, setFormModal] = React.useState<{id: number, title: string, author: string, year: number, category: string}>({id: 0, title: '', author: '', year: 0, category: ''})  
  const [error, setError] = React.useState<{title: string, author: string, year: string, category: string}>({title: '', author: '', year: '', category: ''})
  const [openModalEdit, setOpenModalEdit] = React.useState<boolean>(false)
  
  const validate = (): boolean => {
    if(!formModal.title.trim()) {
      setError({...error, title: "Tên sách không được để trống"})
      return false
    }
    if(bookReducer.list.some(book => book.title.toLowerCase() === formModal.title.toLowerCase() && book.id !== formModal.id)){
      setError({...error, title: "Tên sách không được trùng"})
      return false
    }
    if(isNaN(formModal.year) || formModal.year <= 0){
      setError({...error, year: "Năm xuất bản không hợp lệ"})
      return false
    }
    if(!formModal.category.trim()) {
      setError({...error, category: "Thể loại không được bỏ trống"})
      return false
    }
    return true
  }

  const filterBook = bookReducer.list.filter(book => {
    const matchSearch = book.title.toLowerCase().includes(bookReducer.search.toLowerCase())
    const matchCategory = bookReducer.categorySearch === 'all' || book.category === bookReducer.categorySearch
    return matchSearch && matchCategory
  }).sort((a, b) => {
    switch (bookReducer.sort) {
      case 'A-Z': return a.title.localeCompare(b.title)
      case 'Z-A': return b.title.localeCompare(a.title)
      case 'yearUp': return a.year - b.year
      case 'yearDown': return b.year - a.year
      default: return 0
    }
  })
  React.useEffect(() => {
    dispatch(fetchData())
  }, [dispatch])
  return (
    <div>
      <div className='grid grid-cols-2 gap-4'>
        {filterBook.map(book => (
          <div key={book.id} className='bg-white rounded-md shadow-md p-4 flex items-center gap-20 justify-between text-gray-600'>
            <div>
              <h2 className='text-black font-medium text-[20px]'>{book.title}</h2>
              <p className='text-sm'>{book.author} | {book.year} | {book.category}</p>
            </div>
            <div className='flex gap-3'>
              <button onClick={() => {
                if(confirm('Xác nhận xoá sách?')) dispatch(deleteBook(book.id))
              }} className='cursor-pointer'><Delete/></button>
              <button onClick={() => {
                setFormModal(book)
                setOpenModalEdit(true)
              }} className='cursor-pointer'><Create/></button>
            </div>
          </div>
        ))}
      </div>
      <Modal onOk={() => {
        if(validate() && formModal.id !== null) {
          dispatch(editBook(formModal))
          setOpenModalEdit(false)
          setError({title: '', author: '', year: '', category: ''})
        }
      }} title='Edit Book' open={openModalEdit} onCancel={() => {
        setError({title: '', author: '', year: '', category: ''})
        setOpenModalEdit(false)
      }} okText='Save'>
        <div className='flex flex-col gap-4'>
          <TextField value={formModal.title} onChange={event => setFormModal({...formModal, title: event.target.value})} label={`${error.title ? error.title : 'Title'}`} error={Boolean(error.title)} size='small' fullWidth/>
          <TextField value={formModal.author} onChange={event => setFormModal({...formModal, author: event.target.value})} label={`${error.author ? error.author : 'Author'}`} error={Boolean(error.author)} size='small' fullWidth/>
          <TextField value={formModal.year} onChange={event => setFormModal({...formModal, year: Number(event.target.value)})} label={`${error.year ? error.year : 'Year'}`} error={Boolean(error.year)} size='small' fullWidth/>
          <TextField value={formModal.category} onChange={event => setFormModal({...formModal, category: event.target.value})} label={`${error.category ? error.category : 'Category'}`} error={Boolean(error.category)} size='small' fullWidth/>
        </div>
      </Modal>
    </div>
  )
}
