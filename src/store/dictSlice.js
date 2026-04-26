import { createSlice } from '@reduxjs/toolkit'

const dictSlice = createSlice({
  name: 'dict',
  initialState: {
    savedWords: [],
    darkMode: true,
    recentSearches: [],
  },
  reducers: {
    saveWord: (state, action) => {
      const exists = state.savedWords.find(w => w.word === action.payload.word)
      if (!exists) state.savedWords.push(action.payload)
    },
    removeWord: (state, action) => {
      state.savedWords = state.savedWords.filter(w => w.word !== action.payload)
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode
    },
    addRecentSearch: (state, action) => {
      state.recentSearches = [
        action.payload,
        ...state.recentSearches.filter(w => w !== action.payload)
      ].slice(0, 6)
    }
  }
})

export const { saveWord, removeWord, toggleDarkMode, addRecentSearch } = dictSlice.actions
export default dictSlice.reducer