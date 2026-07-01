import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './Pages/Login';
import Layouts from './Components/Layouts';
import MemberList from './Pages/MemberList';
import MemberForm from './Pages/MemberForm';
import BookList from './Pages/BookList';
import BookForm from './Pages/BookForm';


const App = () => {
  return (
    <Routes>
      <Route path='/login' element={<Login />} />

      <Route path='/' element={<Layouts />}>
          <Route index element={<Navigate to='/login'/>} />
          <Route path='books' element={<BookList />} />
          <Route path='books/add' element={<BookForm />} />
          <Route path='books/edit/:id' element={<BookForm />} />
          <Route path='members' element={<MemberList />} />
          <Route path='members/add' element={<MemberForm />} />
          <Route path='members/edit/:id' element={<MemberForm />} />
      </Route>
    </Routes>
  )
}

export default App