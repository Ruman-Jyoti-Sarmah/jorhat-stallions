import { configureStore } from '@reduxjs/toolkit'
import teamReducer from '../features/team/teamSlice'
import playersReducer from '../features/players/playersSlice'
import matchesReducer from '../features/matches/matchesSlice'
import newsReducer from '../features/news/newsSlice'

export const store = configureStore({
  reducer: {
    team: teamReducer,
    players: playersReducer,
    matches: matchesReducer,
    news: newsReducer,
  },
})
