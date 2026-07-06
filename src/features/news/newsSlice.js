import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  list: [
    {
      id: 'n1',
      title: 'Jorhat Stallions unveil 18-man squad for APL Season 1',
      date: '2026-07-02',
      tag: 'Squad',
      excerpt:
        'The franchise has confirmed its full playing squad ahead of the opening match, with Rajib Gogoi retained as captain and five uncapped players handed maiden contracts.',
    },
    {
      id: 'n2',
      title: 'Season opener confirmed for August 14 at JDSA Stadium',
      date: '2026-06-28',
      tag: 'Fixtures',
      excerpt:
        'The Stallions will host Guwahati Titans in the tournament opener, with the Assam Cricket Association confirming the full Season 1 fixture list this week.',
    },
    {
      id: 'n3',
      title: 'New home jersey draws on Jorhat\u2019s tea garden heritage',
      date: '2026-06-20',
      tag: 'Franchise',
      excerpt:
        'The Season 1 kit pairs Stallion Green with a gold trim and a gamosa-inspired collar stripe, a design the club says reflects the district\u2019s cricketing and cultural identity.',
    },
    {
      id: 'n4',
      title: 'Ticket sales open for the inaugural home stand',
      date: '2026-06-15',
      tag: 'Fans',
      excerpt:
        'General stand and premium pavilion tickets for the first three home fixtures are now available through the district sports association box office.',
    },
    {
      id: 'n5',
      title: 'Gokul Sarma joins as team mentor ahead of Season 1',
      date: '2026-06-05',
      tag: 'Franchise',
      excerpt:
        'The former Assam Ranji Trophy player joins Head Coach Deepak Sharma\u2019s support staff, adding first-class experience to a young dressing room.',
    },
  ],
}

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {},
})

export default newsSlice.reducer
