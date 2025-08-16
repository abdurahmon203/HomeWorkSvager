import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { toDoList } from './services/todo'

export const store = configureStore({
  reducer: {
    [toDoList.reducerPath]: toDoList.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(toDoList.middleware),
})
setupListeners(store.dispatch)