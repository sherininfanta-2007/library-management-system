import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

const BookForm = () => {
  const { addBook, updateBook, books } = useAppContext()
  const navigate = useNavigate()
  const { id } = useParams()

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    publishedYear: '',
    totalCopies: ''
  })

  useEffect(() => {
    if (id) {
      const existingBook = books.find(b => b.id === parseInt(id))
      if (existingBook) {
        setFormData(existingBook)
      }
    }
  }, [id, books])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const parsedData = {
      ...formData,
      totalCopies: parseInt(formData.totalCopies, 10) || 0
    }
    if (id) {
      updateBook(parseInt(id), parsedData)
    } else {
      addBook(parsedData)
    }
    navigate('/books')
  }

  return (
    <div className='max-w-2xl mx-auto space-y-6 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm'>
      <div className='flex items-center justify-between border-b pb-4'>
        <h1 className='text-2xl font-bold text-gray-800'>{id ? 'Edit Book' : 'Add New Book'}</h1>
        <Link to='/books' className='text-blue-600 hover:text-blue-800 font-semibold text-sm transition-colors duration-200'>
          Back to list
        </Link>
      </div>

      <form onSubmit={handleSubmit}>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <div className='md:col-span-2'>
            <label htmlFor='title' className='block text-gray-700 text-sm font-semibold mb-1'>Book Title *</label>
            <input type='text' name='title' id='title' value={formData.title} onChange={handleChange} required className='w-full border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none p-2.5 rounded-lg transition-all duration-200' />
          </div>

          <div>
            <label htmlFor='author' className='block text-gray-700 text-sm font-semibold mb-1'>Author *</label>
            <input type='text' name='author' id='author' value={formData.author} onChange={handleChange} required className='w-full border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none p-2.5 rounded-lg transition-all duration-200' />
          </div>

          <div>
            <label htmlFor='isbn' className='block text-gray-700 text-sm font-semibold mb-1'>ISBN *</label>
            <input type='text' name='isbn' id='isbn' value={formData.isbn} onChange={handleChange} required className='w-full border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none p-2.5 rounded-lg transition-all duration-200' />
          </div>

          <div>
            <label htmlFor='category' className='block text-gray-700 text-sm font-semibold mb-1'>Genre / Category</label>
            <input type='text' name='category' id='category' value={formData.category} onChange={handleChange} className='w-full border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none p-2.5 rounded-lg transition-all duration-200' />
          </div>

          <div>
            <label htmlFor='publishedYear' className='block text-gray-700 text-sm font-semibold mb-1'>Published Year</label>
            <input type='text' name='publishedYear' id='publishedYear' value={formData.publishedYear} onChange={handleChange} className='w-full border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none p-2.5 rounded-lg transition-all duration-200' />
          </div>

          <div className='md:col-span-2'>
            <label htmlFor='totalCopies' className='block text-gray-700 text-sm font-semibold mb-1'>Total Copies</label>
            <input type='number' name='totalCopies' id='totalCopies' value={formData.totalCopies} onChange={handleChange} className='w-full border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none p-2.5 rounded-lg transition-all duration-200' />

            <div className='pt-6 flex justify-end gap-3 border-t mt-6'>
              <Link to='/books' className='bg-white hover:bg-gray-50 text-gray-700 font-semibold px-5 py-2.5 rounded-lg border border-gray-200 transition-colors duration-200 text-sm'>
                Cancel
              </Link>
              <button type='submit' className='bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-lg transition-colors duration-200 cursor-pointer text-sm shadow-sm'>
                {id ? 'Update Book' : 'Add Book'}
              </button>
            </div>        
          </div>
        </div>
      </form>
    </div>
  )
}

export default BookForm