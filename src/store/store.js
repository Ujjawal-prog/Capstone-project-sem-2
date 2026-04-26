import { configureStore } from '@reduxjs/toolkit'
import dictReducer from './dictSlice'

const store = configureStore({
  reducer: {
    dict: dictReducer,
  }
})

export default store