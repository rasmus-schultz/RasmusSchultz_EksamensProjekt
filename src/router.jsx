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
import { BlogArchive } from "./pages/BlogArchive/BlogArchive";
import { BlogPost } from "./pages/BlogPost/BlogPost";
import { FAQ } from "./pages/FAQ/FAQ";
import { Contact } from "./pages/Contact/Contact";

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
      <Route path="/blog-archive" element={<BlogArchive />} />
      <Route path="/blog-archive/blog" element={<BlogPost />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/contact" element={<Contact />} />
    </Route>,
  ),
);

export default router;
