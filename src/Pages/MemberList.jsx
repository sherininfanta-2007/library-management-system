import { Link } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

const MemberList = () => {
  const { members, deleteMember } = useAppContext()

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      deleteMember(id)
    }
  }

  return (
    <div className='max-w-5xl mx-auto p-6 space-y-6 bg-white shadow-sm border border-gray-100'>
      <div className='flex flex-col sm:flex-row justify-between items-center border-b pb-4 gap-4'>
        <h2 className='text-2xl font-bold text-gray-500'>Manage Members</h2>
        <Link to='/members/add' className='bg-blue-600 font-bold text-white p-3 rounded hover:bg-blue-700 transition'>+ Add New Member</Link>
      </div>

      <div className='overflow-x-auto border border-gray-200 rounded-md'>
        <table className='w-full text-left border-collapse'>
          <thead>
            <tr className='bg-gray-100 border-b border-gray-200'>
              <th className='p-4 font-semibold text-gray-600'>Member Details</th>
              <th className='p-4 font-semibold text-gray-600'>Phone</th>
              <th className='p-4 font-semibold text-gray-600'>Membership Type</th>
              <th className='p-4 font-semibold text-gray-600'>Status</th>
              <th className='p-4 font-semibold text-gray-600'>Actions</th>
            </tr>
          </thead>

          <tbody>
            {members.length > 0 ? (
              members.map((m) => (
                <tr key={m.id} className='border-b border-gray-150 hover:bg-gray-50'>
                  <td className='p-4'>
                    <div className='font-semibold text-gray-800'>{m.fullName}</div>
                    <div className='text-sm text-gray-500'>{m.email}</div>
                  </td>
                  <td className='p-4 text-gray-700'>{m.phone}</td>
                  <td className='p-4'>
                    <span className='px-2.5 py-1 text-xs font-semibold rounded bg-blue-50 text-blue-700 border border-blue-100'>
                      {m.membershipType}
                    </span>
                  </td>
                  <td className='p-4'>
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded border ${
                      m.status === 'Active' 
                        ? 'bg-green-50 text-green-700 border-green-100' 
                        : m.status === 'Suspended'
                        ? 'bg-red-50 text-red-700 border-red-100'
                        : 'bg-gray-50 text-gray-700 border-gray-100'
                    }`}>
                      {m.status}
                    </span>
                  </td>
                  <td className='p-4 space-x-3'>
                    <Link to={`/members/edit/${m.id}`} className='text-blue-600 hover:underline font-semibold'>Edit</Link>
                    <button onClick={() => handleDelete(m.id)} className='text-red-600 hover:underline font-semibold cursor-pointer'>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan='5' className='p-8 text-center text-gray-500 font-semibold'>No members registered yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default MemberList