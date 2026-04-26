import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchWord } from '../api/dictionary'
import { addRecentSearch } from '../store/dictSlice'
import WordCard from '../components/WordCard'

function Home({ query, setQuery, result, setResult }) {
  const dispatch = useDispatch()
  const recentSearches = useSelector(state => state.dict.recentSearches)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = (word) => {
    if (!word.trim()) return
    setLoading(true)
    setError('')
    setResult(null)

    fetchWord(word)
      .then(data => {
        setResult(data[0])
        dispatch(addRecentSearch(word.toLowerCase()))
        setLoading(false)
      })
      .catch(() => {
        setError('Word not found! Please check the spelling.')
        setLoading(false)
      })
  }

  return (
    <div className="page">
      <div className="home-hero">
        <h1>📚 DictApp</h1>
        <p>Search any English word for definitions, synonyms & more</p>

        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 Search a word... (e.g. serendipity)"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch(query)}
            className="search-input"
          />
          <button onClick={() => handleSearch(query)} className="btn-search">
            Search
          </button>
        </div>

        {recentSearches.length > 0 && (
          <div className="recent-searches">
            <span>Recent: </span>
            {recentSearches.map(word => (
              <button
                key={word}
                onClick={() => { setQuery(word); handleSearch(word) }}
                className="recent-tag"
              >
                {word}
              </button>
            ))}
          </div>
        )}
      </div>

      {loading && <p className="loading">Looking up the word...</p>}
      {error && <p className="error">{error}</p>}
      {result && !loading && <WordCard data={result} />}
    </div>
  )
}

export default Home