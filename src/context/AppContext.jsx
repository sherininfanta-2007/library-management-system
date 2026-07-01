import { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useAppContext = () => useContext(AppContext)

export const AppProvider = ({ children }) => {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      isbn: '978-0743273565',
      category: 'Fiction',
      publishedYear: '1925',
      totalCopies: 5
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      isbn: '978-0061120084',
      category: 'Classic',
      publishedYear: '1960',
      totalCopies: 3
    },
    {
      id: 3,
      title: '1984',
      author: 'George Orwell',
      isbn: '978-0451524935',
      category: 'Dystopian',
      publishedYear: '1949',
      totalCopies: 0
    }
  ])
  const [members, setMembers] = useState([
    {
      id: 1,
      fullName: 'Princy S',
      email: 'princy@example.com',
      phone: '+91 98765 43210',
      membershipType: 'Faculty',
      status: 'Active'
    },
    {
      id: 2,
      fullName: 'Vijay Kumar',
      email: 'vijay@example.com',
      phone: '+91 87654 32109',
      membershipType: 'Student',
      status: 'Active'
    },
    {
      id: 3,
      fullName: 'Aravind R',
      email: 'aravind@example.com',
      phone: '+91 76543 21098',
      membershipType: 'Regular',
      status: 'Suspended'
    }
  ])

  const addBook = (book) => {
    setBooks([...books, { ...book, id: Date.now() }])
  }

  const deleteBook = (id) => {
    setBooks(books.filter(b => b.id !== id))
  }

  const updateBook = (id, updatedBook) => {
    setBooks(books.map(b => b.id === parseInt(id) ? { ...b, ...updatedBook } : b))
  }

  const addMember = (member) => {
    setMembers([...members, { ...member, id: Date.now() }])
  }

  const deleteMember = (id) => {
    setMembers(members.filter(m => m.id !== id))
  }

  const updateMember = (id, updatedMember) => {
    setMembers(members.map(m => m.id === parseInt(id) ? { ...m, ...updatedMember } : m))
  }

  return (
    <AppContext.Provider value={{ books, addBook, deleteBook, updateBook, members, addMember, deleteMember, updateMember }}>
      {children}
    </AppContext.Provider>
  )
}