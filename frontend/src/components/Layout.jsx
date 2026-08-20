import { useLocation, Outlet } from "react-router-dom";
import { Suspense } from "react";
import Footer from "./Footer";
import Header from "./Header";
import Loader from "../UI/Loader";

function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Suspense key={location.pathname} fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
