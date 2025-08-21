import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"
import { NavigationProvider } from "../contexts/NavigationContext"
import NavigationContent from "../components/NavigationContent"

const MainLayout = () => {
  return (
    <NavigationProvider>
      <div className="min-h-screen">
        <Navbar/>
        <NavigationContent/>
        <Outlet/>
        <Footer/>
      </div>
    </NavigationProvider>
  )
}

export default MainLayout;


