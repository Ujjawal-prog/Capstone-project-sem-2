import { useDispatch, useSelector } from 'react-redux'
import { saveWord, removeWord } from '../store/dictSlice'

function WordCard({ data }) {
  const dispatch = useDispatch()
  const savedWords = useSelector(state => state.dict.savedWords)
  const isSaved = savedWords.some(w => w.word === data.word)

  const phonetic = data.phonetics?.find(p => p.text)?.text || ''
  const audioUrl = data.phonetics?.find(p => p.audio)?.audio || ''

  const playAudio = () => {
    if (audioUrl) {
      new Audio(audioUrl).play()
    }
  }

  return (
    <div className="word-card">
      {/* Word Header */}
      <div className="word-header">
        <div>
          <h1 className="word-title">{data.word}</h1>
          {phonetic && <p className="phonetic">{phonetic}</p>}
        </div>
        <div className="word-actions">
          {audioUrl && (
            <button onClick={playAudio} className="btn-audio">🔊 Play</button>
          )}
          <button
            onClick={() => isSaved ? dispatch(removeWord(data.word)) : dispatch(saveWord(data))}
            className={isSaved ? 'btn-remove' : 'btn-save'}
          >
            {isSaved ? '❌ Remove' : '❤️ Save'}
          </button>
        </div>
      </div>

      {/* Meanings */}
      {data.meanings?.map((meaning, i) => (
        <div key={i} className="meaning-block">
          <p className="part-of-speech">{meaning.partOfSpeech}</p>

          <div className="definitions">
            {meaning.definitions?.slice(0, 3).map((def, j) => (
              <div key={j} className="definition">
                <p className="def-text">📌 {def.definition}</p>
                {def.example && (
                  <p className="def-example">💬 "{def.example}"</p>
                )}
              </div>
            ))}
          </div>

          {meaning.synonyms?.length > 0 && (
            <div className="synonyms">
              <span>Synonyms: </span>
              {meaning.synonyms.slice(0, 5).map((syn, k) => (
                <span key={k} className="syn-tag">{syn}</span>
              ))}
            </div>
          )}

          {meaning.antonyms?.length > 0 && (
            <div className="antonyms">
              <span>Antonyms: </span>
              {meaning.antonyms.slice(0, 5).map((ant, k) => (
                <span key={k} className="ant-tag">{ant}</span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default WordCard