import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import SearchPage from './pages/SearchPage'
import MovieDetails from './pages/MovieDetails'
import FavoritesPage from './pages/FavoritesPage'
import { useTheme } from './theme/ThemeProvider'
import { FaMoon, FaSun, FaHeart } from 'react-icons/fa'
import clsx from 'clsx'

export default function App(){
  const { theme, toggle } = useTheme()
  const favs = JSON.parse(localStorage.getItem('omdb_favs') || '[]')
  return (
    <div className={clsx('min-h-screen', theme === 'dark' ? 'dark' : '')}>
      <div className='bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 min-h-screen transition-smooth'>
        <header className="sticky top-0 z-40 bg-white/60 dark:bg-gray-900/60 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
          <div className="container mx-auto px-4 py-3 flex items-center justify-between">
            <Link to='/' className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-md bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold'>OM</div>
              <div className='font-bold text-lg'>OMDB Modern</div>
            </Link>
            <div className='flex items-center gap-3'>
              <Link to='/favorites' className='relative inline-flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-smooth'>
                <FaHeart />
                <span className='text-sm hidden md:inline'>Favorites</span>
                {favs.length > 0 && <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-2'>{favs.length}</span>}
              </Link>
              <button onClick={toggle} aria-label='Toggle theme' className='p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-smooth'>
                {theme === 'dark' ? <FaSun/> : <FaMoon/>}
              </button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-6">
          <Routes>
            <Route path='/' element={<SearchPage/>} />
            <Route path='/movie/:id' element={<MovieDetails/>} />
            <Route path='/favorites' element={<FavoritesPage/>} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
