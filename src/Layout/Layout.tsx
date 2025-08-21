import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import NavigationContent from "../components/NavigationContent";

const Layout: React.FC = () => {
  return (
    <div>
      <Navbar />
      <NavigationContent />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
