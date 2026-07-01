import { Link } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

const BookList = () => {
  const { books, deleteBook } = useAppContext()

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      deleteBook(id)
    }
  }

  return (
    <div className='max-w-5xl mx-auto p-6 space-y-6 bg-white shadow-sm border border-gray-100 rounded-xl'>
      <div className='flex flex-col sm:flex-row justify-between items-center border-b pb-4 gap-4'>
        <h2 className='text-2xl font-bold text-gray-700'>Manage Books</h2>
        <Link to='/books/add' className='bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-lg shadow-sm transition-colors duration-200'>
          + Add New Books
        </Link>
      </div>

      <div className='overflow-x-auto border border-gray-200 rounded-lg'>
        <table className='w-full text-left border-collapse'>
          <thead>
            <tr className='bg-gray-50 border-b border-gray-200'>
              <th className='p-4 font-semibold text-gray-600 text-sm'>Book Details</th>
              <th className='p-4 font-semibold text-gray-600 text-sm'>ISBN & Category</th>
              <th className='p-4 font-semibold text-gray-600 text-sm'>Stock Status</th>
              <th className='p-4 font-semibold text-gray-600 text-sm'>Actions</th>
            </tr>
          </thead>

          <tbody className='divide-y divide-gray-100'>
            {books.length > 0 ? (
              books.map((b) => (
                <tr key={b.id} className='hover:bg-gray-50/50 transition-colors duration-150'>
                  <td className='p-4'>
                    <div className='font-semibold text-gray-800 text-base'>{b.title}</div>
                    <div className='text-sm text-gray-500'>by <span className='italic'>{b.author}</span></div>
                  </td>

                  <td className='p-4'>
                    <div className='font-medium text-gray-700 text-sm'>{b.isbn}</div>
                    <div className='text-xs text-blue-600 font-semibold bg-blue-50 border border-blue-100 rounded px-1.5 py-0.5 inline-block mt-1'>
                      {b.category || 'Uncategorized'}
                    </div>
                  </td>

                  <td className='p-4'>
                    <div className='flex items-center gap-1.5'>
                      <span className={`w-2 h-2 rounded-full ${parseInt(b.totalCopies) > 0 ? 'bg-green-500' : 'bg-red-500'}`}></span>
                      <span className='font-medium text-gray-700 text-sm'>
                        {b.totalCopies || 0} copies
                      </span>
                    </div>
                  </td>

                  <td className='p-4 space-x-3 text-sm'>
                    <Link to={`/books/edit/${b.id}`} className='text-blue-600 hover:text-blue-800 hover:underline font-semibold'>
                      Edit
                    </Link>
                    <button 
                      onClick={() => handleDelete(b.id)} 
                      className='text-red-600 hover:text-red-800 hover:underline font-semibold cursor-pointer'
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan='4' className='p-8 text-center text-gray-400 font-semibold text-sm'>
                  No books registered in the catalogue yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default BookList