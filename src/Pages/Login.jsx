import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Redirect to home/books page on sign in
    navigate('/books')
  }

  return (
    <div className='min-h-screen bg-gray-100 flex flex-col justify-center items-center px-4'>
      <div className='max-w-md w-full bg-white border border-gray-200 p-8 rounded-xl shadow-md'>
        <div className='text-center mb-6'>
          <h1 className='text-2xl font-bold text-gray-800'>Libris Admin Panel</h1>
          <p className='text-gray-500 text-sm mt-1'>Simple Library Management</p>
        </div>
          
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label htmlFor="username" className='block text-gray-600 text-sm font-semibold mb-1'>Username *</label>
            <input 
              type="text" 
              name="username" 
              id="username" 
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="E.g Admin" 
              className='w-full p-2.5 border border-gray-300 rounded-lg text-gray-700 bg-gray-50 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all'
            />
          </div>
          <div>
            <label htmlFor="password" className='block text-gray-600 text-sm font-semibold mb-1'>Password *</label>
            <input 
              type="password" 
              name="password" 
              id="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="E.g Password" 
              className='w-full p-2.5 border border-gray-300 rounded-lg text-gray-700 bg-gray-50 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all'
            />
          </div>
          <button 
            type="submit"
            className='bg-blue-600 py-2.5 text-white font-bold w-full rounded-lg hover:bg-blue-700 cursor-pointer shadow-sm transition-colors mt-2'
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login