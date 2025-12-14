import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const UnprotectedRoute = () => {
  return (

    <div style={{ display: "flex", width: "100%", flexDirection: "column" }}>
      <Header />
      <div style={{ display: "flex", flexDirection: "column", alignItems: 'center' }}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};
