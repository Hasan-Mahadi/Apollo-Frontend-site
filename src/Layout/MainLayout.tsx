import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"

const MainLayout = () => {
  return (
    <div className="min-h-screen">
      <Navbar/>
      <div className="pt-15 md:pt-10 ">
        <Outlet/>
      </div>
      <Footer/>
    </div>
  )
}

export default MainLayout;


