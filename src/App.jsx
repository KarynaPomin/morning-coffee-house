import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header/Header'
import AboutPage from './pages/AboutPage'
import MainPage from './pages/MainPage'
import MenuPage from './pages/MenuPage'
import OrderPage from './pages/OrderPage'

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/order" element={<OrderPage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App
