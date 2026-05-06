

import { lazy } from "react";
import { Routes, Route } from "react-router-dom";

// import Layout from "../layout/Layout";
// import Home from "../pages/Home";
// import Login from "../pages/Login";
// import About from "../pages/About";
// import Contact from "../pages/Contact";
// import Fashion from "../pages/sidebar/fashion";

const  Layout = lazy(()=>import( "../layout/Layout"));
const Home =lazy(()=>import( "../pages/Home")); ;
const Login = lazy(()=>import( "../pages/Login"));
const About =lazy(()=>import( "../pages/About")) ;
const Contact =lazy(()=>import( "../pages/Contact")) ;
const Fashion = lazy(()=>import( "../pages/sidebar/fashion"));

function AppRoutes() {
  return (
    <Routes>
     
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact/>}/>

        
        <Route path="/fashion" element={<Fashion />} />
        <Route path="electronics" element={<Home />} />
        {/* <Route path="shoes" element={<Home />} />
        <Route path="grocery" element={<Home />} />
        <Route path="kitchen" element={<Home />} />
        <Route path="toys" element={<Home />} /> */}
      </Route>

      {/* Separate Route */}
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default AppRoutes;