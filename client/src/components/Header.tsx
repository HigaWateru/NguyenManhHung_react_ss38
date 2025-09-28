import {Button, FormControl, InputLabel, MenuItem, Select, TextField} from '@mui/material'
import { Modal } from 'antd'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { type AppDispatch, type RootState } from '../stores'
import { addBook } from '../apis/book.api'
import { setCategoryFilter, setSearch, setSort } from '../slices/bookSlice'

export default function Header() {
  const bookReducer = useSelector((state: RootState) => state.bookSlice)
  const dispatch = useDispatch<AppDispatch>()

  const [openModalAdd, setOpenModalAdd] = React.useState<boolean>(false)
  const [formModal, setFormModal] = React.useState<{title: string, author: string, year: number, category: string}>({title: '', author: '', year: 0, category: ''})
  const [error, setError] = React.useState<{title: string, author: string, year: string, category: string}>({title: '', author: '', year: '', category: ''})

  const categories = Array.from(new Set(bookReducer.list.map(book => book.category)))
  const validate = (): boolean => {
    if(!formModal.title.trim()) {
      setError({...error, title: "Tên sách không được để trống"})
      return false
    }
    if(bookReducer.list.some(book => book.title.toLowerCase() === formModal.title.toLowerCase())){
      setError({...error, title: "Tên sách không được trùng"})
      return false
    }
    if(!formModal.author.trim()) {
      setError({...error, author: "Tên tác giả không được để trống"})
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
  return (
    <div>
      <div className='flex flex-col gap-5'>
        <div >
          <h1 className='text-3xl font-medium mb-3'>🎓 Book Manager</h1>
          <Button onClick={() => setOpenModalAdd(true)} color='primary' variant='contained'>ADD BOOK</Button>
        </div>
        <div className='flex gap-4 bg-white p-4 rounded-lg shadow-md'>
          <TextField value={bookReducer.search} onChange={event => dispatch(setSearch(event.target.value))} label='Tìm theo tên' name='search' size='small'/>
          <FormControl size='small' style={{width: '100px'}}>
              <InputLabel id='category-search'>Category</InputLabel>
              <Select value={bookReducer.categorySearch} onChange={event => dispatch(setCategoryFilter(event.target.value))} labelId='category-search' id='category-search' label='Category'>
                  <MenuItem value='all'>Tất cả</MenuItem>
                  {categories.map(category => (<MenuItem value={category}>{category}</MenuItem>))}
              </Select>
          </FormControl>
          <FormControl size='small' style={{width: '150px'}}>
              <InputLabel id='sort-age'>Category</InputLabel>
              <Select value={bookReducer.sort} onChange={event => dispatch(setSort(event.target.value))} labelId='sort-age' id='sort-age' label='Sắp xếp'>
                  <MenuItem value='A-Z'>Name A → Z</MenuItem>
                  <MenuItem value='Z-A'>Name Z → A</MenuItem>
                  <MenuItem value='yearUp'>Year ↑</MenuItem>
                  <MenuItem value='yearDown'>Year ↓</MenuItem>
              </Select>
          </FormControl>
          <Button onClick={() => {
            dispatch(setSearch(''))
            dispatch(setSort('A-Z'))
            dispatch(setCategoryFilter('all'))
          }} color='primary' variant='outlined'>CLEAR</Button>
        </div>
      </div>
      <Modal onOk={() => {
        if(validate()) {
          dispatch(addBook({id: Date.now(), title: formModal.title.trim(), author: formModal.author.trim(), year: formModal.year, category: formModal.category.trim()}))
          setOpenModalAdd(false)
          setFormModal({title: '', author: '', year: 0, category: ''})
          setError({title: '', author: '', year: '', category: ''})
        }
      }} title='Add Book' open={openModalAdd} onCancel={() => {
        setError({title: '', author: '', year: '', category: ''})
        setOpenModalAdd(false)
      }} okText='Add'>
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
