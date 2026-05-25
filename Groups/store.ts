import { configureStore } from '@reduxjs/toolkit'
import groupReducer from "../Groups/GroupSlice"
import studentReducer from "../Groups/StudentSlice"

export const store = configureStore({
    reducer: {
        group: groupReducer,
        student: studentReducer
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch