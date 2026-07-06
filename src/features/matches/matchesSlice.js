import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  list: [
    {
      id: 'm1',
      matchNo: 1,
      status: 'upcoming',
      opponent: 'Guwahati Titans',
      venue: 'JDSA Stadium, Jorhat',
      date: '2026-08-14',
      time: '19:00',
      isHome: true,
    },
    {
      id: 'm2',
      matchNo: 4,
      status: 'upcoming',
      opponent: 'Tezpur Tigers',
      venue: 'Nehru Stadium, Tezpur',
      date: '2026-08-19',
      time: '15:30',
      isHome: false,
    },
    {
      id: 'm3',
      matchNo: 7,
      status: 'upcoming',
      opponent: 'Silchar Strikers',
      venue: 'JDSA Stadium, Jorhat',
      date: '2026-08-23',
      time: '19:00',
      isHome: true,
    },
    {
      id: 'm4',
      matchNo: 10,
      status: 'upcoming',
      opponent: 'Nagaon Warriors',
      venue: 'Nagaon Stadium, Nagaon',
      date: '2026-08-28',
      time: '15:30',
      isHome: false,
    },
    {
      id: 'm5',
      matchNo: 13,
      status: 'upcoming',
      opponent: 'Dibrugarh Daredevils',
      venue: 'JDSA Stadium, Jorhat',
      date: '2026-09-02',
      time: '19:00',
      isHome: true,
    },
    {
      id: 'r1',
      matchNo: 0,
      status: 'result',
      type: 'Warm-up',
      opponent: 'Assam Under-23s',
      venue: 'JDSA Stadium, Jorhat',
      date: '2026-08-06',
      time: '14:00',
      isHome: true,
      result: 'won',
      summary: 'Jorhat Stallions won by 6 wickets',
      scoreFor: '162/4 (18.2 ov)',
      scoreAgainst: '158/8 (20 ov)',
    },
  ],
}

const matchesSlice = createSlice({
  name: 'matches',
  initialState,
  reducers: {},
})

export default matchesSlice.reducer
