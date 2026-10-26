import {
  createBrowserRouter,
  createRoutesFromElements,
  Outlet,
  Route,
} from "react-router-dom";

import { RequireAdmin } from "./func/RequireAdmin";
import { NotFound } from "./pages/NotFound/NotFound";
import { Login } from "./pages/Login/Login";
import { Home } from "./pages/Home/Home";
import { Backoffice } from "./pages/Backoffice/Backoffice";
import { Menu } from "./pages/Menu/Menu";
import { Booking } from "./pages/Booking/Booking";

function Layout() {
  return (
    <>
      <Outlet />
    </>
  );
}

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />}>
      <Route path="*" element={<NotFound />} />
      <Route index element={<Home />} />
      <Route
        path="/backoffice"
        element={
          <RequireAdmin>
            <Backoffice />
          </RequireAdmin>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/booking" element={<Booking />} />
    </Route>,
  ),
);

export default router;
