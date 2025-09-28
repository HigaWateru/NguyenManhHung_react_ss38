import { useSelector } from "react-redux"
import Header from "./components/Header"
import BookList from "./components/BookList"
import type { RootState } from "./stores"
import { Spin } from 'antd'
import { LoadingOutlined } from '@ant-design/icons'

function App() {
  const loading = useSelector((state: RootState) => state.bookSlice.loading)
  return (
    <div className="w-[100vw] h-[100vh] flex justify-center items-center">
      <Spin spinning={loading} size="large" indicator={<LoadingOutlined spin/>}>
        <div className="p-4 flex flex-col gap-4 bg-[#f5f5f5] rounded-lg">
          <Header/>
          <BookList/>
        </div>
      </Spin>
    </div>
  )
}

export default App
