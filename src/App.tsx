import { Outlet } from 'react-router-dom'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'

export default function App() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="main-wrapper">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
