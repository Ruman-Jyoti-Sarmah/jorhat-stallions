import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Squad from '../pages/Squad'
import PlayerDetail from '../pages/PlayerDetail'
import Schedule from '../pages/Schedule'
import News from '../pages/News'
import Gallery from '../pages/Gallery'
import Contact from '../pages/Contact'
import NotFound from '../pages/NotFound'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/squad" element={<Squad />} />
      <Route path="/squad/:id" element={<PlayerDetail />} />
      <Route path="/schedule" element={<Schedule />} />
      <Route path="/news" element={<News />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
