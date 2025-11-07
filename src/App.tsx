import { useEffect, useState } from "react"

interface User {
  id: number
  name: string
  email: string
  phone: string
  website: string
  company: {
    name: string
    catchPhrase: string
  }
  address: {
    street: string
    city: string
    zipcode: string
  }
}

function App() {
  const [data, setData] = useState<User[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<'name' | 'company'>('name')
  
  useEffect(() => {
    const fetchApi = async() => {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch("https://jsonplaceholder.typicode.com/users")
        if (!res.ok) throw new Error('Failed to fetch users')
        const data = await res.json()
        setData(data)
      } catch (error) {
        console.error("Failed to fetch users:", error)
        setError("Unable to load users. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchApi()
  }, [])

  const filteredData = data
    .filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.company.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name)
      }
      return a.company.name.localeCompare(b.company.name)
    })

  return (
    <div className="min-h-screen py-12 px-4 font-poppins">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
            User Directory
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-light">
            Discover and connect with amazing people
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="max-w-2xl mx-auto mb-12 animate-fade-in space-y-4" style={{ animationDelay: '0.1s' }}>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search by name, email, or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-5 border-0 rounded-2xl bg-white/20 backdrop-blur-xl text-white placeholder-white/60 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300 text-lg shadow-2xl"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute inset-y-0 right-0 pr-5 flex items-center text-white/60 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          
          <div className="flex items-center justify-between bg-white/15 backdrop-blur-xl rounded-2xl p-4 shadow-xl">
            <span className="text-white/80 text-sm font-medium">Sort by:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setSortBy('name')}
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  sortBy === 'name'
                    ? 'bg-white text-purple-600 shadow-lg'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                Name
              </button>
              <button
                onClick={() => setSortBy('company')}
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  sortBy === 'company'
                    ? 'bg-white text-purple-600 shadow-lg'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                Company
              </button>
            </div>
          </div>

          {!loading && (
            <div className="text-center text-white/70 text-sm">
              {filteredData.length === data.length 
                ? `Showing all ${data.length} users`
                : `Found ${filteredData.length} of ${data.length} users`
              }
            </div>
          )}
        </div>

        {error && (
          <div className="max-w-2xl mx-auto mb-8 bg-red-500/20 backdrop-blur-xl border border-red-300/30 rounded-2xl p-6 animate-fade-in">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-red-200 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-white font-medium">{error}</p>
            </div>
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, index) => (
              <div
                key={index}
                className="bg-white/20 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-white/20 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-14 h-14 rounded-full skeleton mr-4"></div>
                  <div className="flex-1">
                    <div className="h-5 skeleton rounded mb-2 w-3/4"></div>
                    <div className="h-4 skeleton rounded w-1/2"></div>
                  </div>
                </div>
                <div className="h-4 skeleton rounded mb-4 w-2/3"></div>
                <div className="h-12 skeleton rounded"></div>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredData.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredData.map((item, index) => (
              <div
                key={item.id}
                className="group bg-white/15 backdrop-blur-xl p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 animate-fade-in border border-white/20 hover:border-white/40 cursor-pointer"
                style={{ animationDelay: `${index * 0.05}s` }}
                onClick={() => setSelectedUser(item)}
              >
                <div className="flex items-start mb-5">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-400 via-pink-400 to-rose-400 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {item.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-bold text-white mb-1 truncate group-hover:text-pink-200 transition-colors">
                      {item.name}
                    </h2>
                    <p className="text-white/70 text-sm truncate">{item.email}</p>
                  </div>
                </div>
                
                <div className="mb-5 space-y-2">
                  <div className="flex items-center text-white/80 text-sm">
                    <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span className="truncate">{item.company.name}</span>
                  </div>
                  <div className="flex items-center text-white/70 text-sm">
                    <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="truncate">{item.address.city}</span>
                  </div>
                </div>

                <button
                  className="w-full px-4 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 text-white rounded-xl hover:from-purple-600 hover:via-pink-600 hover:to-rose-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <span>View Details</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredData.length === 0 && (
          <div className="text-center py-20 animate-fade-in">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No users found</h3>
            <p className="text-white/70">Try adjusting your search criteria</p>
          </div>
        )}
      </div>

      {selectedUser && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in"
          onClick={() => setSelectedUser(null)}
        >
          <div 
            className="bg-white/95 backdrop-blur-xl p-8 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/30 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start mb-8 pb-6 border-b border-gray-200">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 via-pink-400 to-rose-400 rounded-2xl flex items-center justify-center text-white font-bold text-3xl mr-5 shadow-xl">
                {selectedUser.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-3xl font-bold text-gray-800 mb-2">{selectedUser.name}</h3>
                <p className="text-gray-600 text-lg">{selectedUser.email}</p>
              </div>
              <button
                onClick={() => setSelectedUser(null)}
                className="ml-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-5 rounded-2xl">
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Company</p>
                    <p className="text-lg font-bold text-gray-800">{selectedUser.company.name}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic pl-13">"{selectedUser.company.catchPhrase}"</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-5 rounded-2xl">
                  <div className="flex items-center mb-2">
                    <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center mr-3">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Phone</p>
                      <p className="text-gray-800 font-semibold">{selectedUser.phone}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 p-5 rounded-2xl">
                  <div className="flex items-center mb-2">
                    <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center mr-3">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Website</p>
                      <a 
                        href={`http://${selectedUser.website}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-green-600 hover:text-green-700 font-semibold hover:underline"
                      >
                        {selectedUser.website}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 p-5 rounded-2xl">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center mr-3 flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-medium mb-1">Address</p>
                    <p className="text-gray-800 font-semibold">
                      {selectedUser.address.street}
                    </p>
                    <p className="text-gray-700">
                      {selectedUser.address.city}, {selectedUser.address.zipcode}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <a
                href={`mailto:${selectedUser.email}`}
                className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>Email</span>
              </a>
              <button
                onClick={() => setSelectedUser(null)}
                className="flex-1 px-6 py-4 bg-gradient-to-r from-gray-700 to-gray-900 text-white rounded-2xl hover:from-gray-800 hover:to-black transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>Close</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="text-center py-8 mt-12">
        <p className="text-white/60 text-sm">
          Built with React, TypeScript & Tailwind CSS
        </p>
        <p className="text-white/40 text-xs mt-2">
          Assignment for Brokod Software Engineer Intern Position
        </p>
      </footer>
    </div>
  )
}

export default App
