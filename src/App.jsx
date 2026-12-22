import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import Analytics from "./components/layout/Analytics.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import ServiceDetails from "./pages/ServiceDetails.jsx";
import Gallery from "./pages/Gallery.jsx";
import Blogs from "./pages/Blogs.jsx";
import BlogDetails from "./pages/BlogDetails.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <>
      <Analytics />
      <Routes>
        {/* Header + Footer wrap every page. Each page renders in the middle (<Outlet />) */}
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:id" element={<ServiceDetails />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="blogs/:slug" element={<BlogDetails />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}







// import { Routes, Route } from "react-router-dom";
// import Layout from "./components/layout/Layout.jsx";
// import Home from "./pages/Home.jsx";
// import About from "./pages/About.jsx";
// import Services from "./pages/Services.jsx";
// import ServiceDetails from "./pages/ServiceDetails.jsx";
// import Gallery from "./pages/Gallery.jsx";
// import Blogs from "./pages/Blogs.jsx";
// import BlogDetails from "./pages/BlogDetails.jsx";
// import Contact from "./pages/Contact.jsx";
// import NotFound from "./pages/NotFound.jsx";

// export default function App() {
//   return (
//     <Routes>
//       {/* Header + Footer wrap every page. Each page renders in the middle (<Outlet />) */}
//       <Route element={<Layout />}>
//         <Route index element={<Home />} />
//         <Route path="about" element={<About />} />
//         <Route path="services" element={<Services />} />
//         <Route path="services/:id" element={<ServiceDetails />} />
//         <Route path="gallery" element={<Gallery />} />
//         <Route path="blogs" element={<Blogs />} />
//         <Route path="blogs/:slug" element={<BlogDetails />} />
//         <Route path="contact" element={<Contact />} />
//         <Route path="*" element={<NotFound />} />
//       </Route>
//     </Routes>
//   );
// }
