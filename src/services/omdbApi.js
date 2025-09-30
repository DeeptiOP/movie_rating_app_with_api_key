import axios from 'axios'

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || ''
const BASE = 'https://www.omdbapi.com/'

export async function searchMovies({ query, page=1, type='' }){
  const params = { s: query, apikey: API_KEY, page }
  if(type) params.type = type
  const { data } = await axios.get(BASE, { params })
  return data
}

export async function getMovieById(id){
  const { data } = await axios.get(BASE, { params: { i: id, apikey: API_KEY, plot: 'full' } })
  return data
}
