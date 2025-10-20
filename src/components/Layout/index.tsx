import { Outlet, useLocation } from "react-router-dom";
import { Header } from "../Header/Header";
import { Footer } from "../Footer/Footer";

const Layout = () => {
  const location = useLocation();

  // Páginas onde o Header não deve aparecer
  const hideHeaderRoutes = ["/checkout", "/login"];

  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);
  return (
    <>
      <div className="flex flex-col min-h-screen">
          {!shouldHideHeader && <Header />}
        <main className={`flex-1`}>
          <Outlet />
        </main>

        <Footer />
      </div>
    </>
  );
};

export { Layout };
