import { useSelector, useDispatch } from 'react-redux'
import { removeWord } from '../store/dictSlice'

function Saved() {
  const savedWords = useSelector(state => state.dict.savedWords)
  const dispatch = useDispatch()

  return (
    <div className="page">
      <h2 className="page-title">❤️ Saved Words</h2>
      {savedWords.length === 0 ? (
        <p className="loading">No saved words yet. Search and save some! 📚</p>
      ) : (
        <div className="saved-grid">
          {savedWords.map(word => {
            const firstDef = word.meanings?.[0]?.definitions?.[0]?.definition || 'No definition available'
            const partOfSpeech = word.meanings?.[0]?.partOfSpeech || ''

            return (
              <div key={word.word} className="saved-card">
                <div className="saved-card-header">
                  <h3>{word.word}</h3>
                  <span className="saved-pos">{partOfSpeech}</span>
                </div>
                <p className="saved-def">{firstDef}</p>
                <button
                  className="btn-remove"
                  onClick={() => dispatch(removeWord(word.word))}
                >
                  ❌ Remove
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Saved