import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

const MemberForm = () => {
  const { addMember, updateMember, members } = useAppContext()
  const navigate = useNavigate()
  const { id } = useParams()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    membershipType: 'Student',
    status: 'Active',
    address: ''
  })

  useEffect(() => {
    if (id) {
      const existingMember = members.find(m => m.id === parseInt(id))
      if (existingMember) {
        setFormData(existingMember)
      }
    }
  }, [id, members])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (id) {
      updateMember(parseInt(id), formData)
    } else {
      addMember(formData)
    }
    navigate('/members')
  }

  return (
    <div className='max-w-2xl mx-auto space-y-6 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm'>
      <div className='flex items-center justify-between border-b pb-4'>
        <h1 className='text-2xl font-bold text-gray-800'>{id ? 'Edit Member' : 'Add New Member'}</h1>
        <Link to='/members' className='text-blue-600 hover:text-blue-800 font-semibold text-sm transition-colors duration-200'>
          Back to list
        </Link>
      </div>

      <form onSubmit={handleSubmit}>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <div className='md:col-span-2'>
            <label htmlFor='fullName' className='block text-gray-700 text-sm font-semibold mb-1'>Full Name *</label>
            <input 
              type='text' 
              name='fullName' 
              id='fullName' 
              value={formData.fullName} 
              onChange={handleChange} 
              required 
              className='w-full border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none p-2.5 rounded-lg transition-all duration-200' 
            />
          </div>

          <div>
            <label htmlFor='email' className='block text-gray-700 text-sm font-semibold mb-1'>Email Address *</label>
            <input 
              type='email' 
              name='email' 
              id='email' 
              value={formData.email} 
              onChange={handleChange} 
              required 
              className='w-full border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none p-2.5 rounded-lg transition-all duration-200' 
            />
          </div>

          <div>
            <label htmlFor='phone' className='block text-gray-700 text-sm font-semibold mb-1'>Phone Number *</label>
            <input 
              type='tel' 
              name='phone' 
              id='phone' 
              value={formData.phone} 
              onChange={handleChange} 
              required 
              className='w-full border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none p-2.5 rounded-lg transition-all duration-200' 
            />
          </div>

          <div>
            <label htmlFor='membershipType' className='block text-gray-700 text-sm font-semibold mb-1'>Membership Type *</label>
            <select 
              name='membershipType' 
              id='membershipType' 
              value={formData.membershipType} 
              onChange={handleChange} 
              className='w-full border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none p-2.5 rounded-lg bg-white transition-all duration-200'
            >
              <option value='Student'>Student</option>
              <option value='Faculty'>Faculty</option>
              <option value='Regular'>Regular / General</option>
            </select>
          </div>

          <div>
            <label htmlFor='status' className='block text-gray-700 text-sm font-semibold mb-1'>Membership Status *</label>
            <select 
              name='status' 
              id='status' 
              value={formData.status} 
              onChange={handleChange} 
              className='w-full border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none p-2.5 rounded-lg bg-white transition-all duration-200'
            >
              <option value='Active'>Active</option>
              <option value='Inactive'>Inactive</option>
              <option value='Suspended'>Suspended</option>
            </select>
          </div>

          <div className='md:col-span-2'>
            <label htmlFor='address' className='block text-gray-700 text-sm font-semibold mb-1'>Address</label>
            <textarea 
              name='address' 
              id='address' 
              rows='3' 
              value={formData.address || ''} 
              onChange={handleChange} 
              className='w-full border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none p-2.5 rounded-lg transition-all duration-200'
            ></textarea>
          </div>

          <div className='md:col-span-2 pt-6 flex justify-end gap-3 border-t mt-6'>
            <Link to='/members' className='bg-white hover:bg-gray-50 text-gray-700 font-semibold px-5 py-2.5 rounded-lg border border-gray-200 transition-colors duration-200 text-sm'>
              Cancel
            </Link>
            <button 
              type='submit' 
              className='bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-lg transition-colors duration-200 cursor-pointer text-sm shadow-sm'
            >
              {id ? 'Update Member' : 'Add Member'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default MemberForm