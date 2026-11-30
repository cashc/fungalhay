import { Outlet } from "react-router";
import Footer from "./Footer";
import Header from "./Header";
import ScrollManager from "./ScrollManager";

export default function Layout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <ScrollManager />
      <a href="#main" className="visually-hidden-focusable position-absolute p-2 bg-light">
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
