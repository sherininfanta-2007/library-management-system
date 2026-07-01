import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const isBooksActive = location.pathname.startsWith('/books') || location.pathname === '/';
  const isMembersActive = location.pathname.startsWith('/members');

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200/80 shadow-sm sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          
          <Link to="/books" className="flex items-center gap-2 font-bold text-xl text-blue-600 hover:opacity-90 transition-opacity">
            <span>Libris</span>
            <span className="text-gray-400 font-normal text-sm">Admin</span>
          </Link>

          <div className="flex space-x-4 items-center">
            <Link 
              to="/books" 
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                isBooksActive 
                  ? 'text-blue-600 bg-blue-50/50' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
              }`}
            >
              Books
            </Link>

            <Link
              to="/members"
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                isMembersActive 
                  ? 'text-blue-600 bg-blue-50/50' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
              }`}
            >
              Members
            </Link>

            <Link 
              to="/login"
              className="ml-2 px-4 py-2 bg-gray-950 text-white rounded-lg text-xs font-bold hover:bg-red-600 transition-colors shadow-sm duration-200"
            >
              Logout
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
