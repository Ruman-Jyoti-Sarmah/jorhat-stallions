import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  name: 'Jorhat Stallions',
  shortName: 'JST',
  tagline: 'Bred for the Chase',
  league: 'Assam Premier League',
  season: 'Season 1',
  association: 'Affiliated to the Assam Cricket Association',
  founded: 2026,
  homeGround: 'JDSA Stadium, Jorhat',
  colors: ['Stallion Green', 'Gamosa Red', 'Trophy Gold'],
  owner: 'Brahmaputra Sporting Ventures',
  headCoach: 'Deepak Sharma',
  mentor: 'Gokul Sarma (Former Assam Ranji Trophy player)',
  captain: 'Rajib Gogoi',
  viceCaptain: 'Ankur Baruah',
  about: [
    'Jorhat Stallions represent the tea capital of Assam in the inaugural season of the Assam Premier League. Built on the pace and grit of upper Assam cricket, the franchise draws its playing group from district associations across Jorhat, Golaghat and Sivasagar.',
    'The franchise is run under the direct affiliation of the Assam Cricket Association, with a mandate to develop domestic talent through the T20 format while competing for the Season 1 title.',
    'The Stallions crest merges the running horse — for speed between the wickets and in the field — with a tea-leaf motif that nods to the gardens surrounding the JDSA Stadium.',
  ],
  honours: [
    { label: 'League Titles', value: '0' },
    { label: 'Seasons Played', value: '1' },
    { label: 'Home Ground Capacity', value: '18,000' },
    { label: 'Squad Size', value: '18' },
  ],
  socials: {
    instagram: 'https://instagram.com',
    twitter: 'https://x.com',
    youtube: 'https://youtube.com',
  },
}

const teamSlice = createSlice({
  name: 'team',
  initialState,
  reducers: {},
})

export default teamSlice.reducer
