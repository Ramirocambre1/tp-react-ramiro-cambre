import { BrowserRouter,Routes,Route } from "react-router-dom";
import { Home } from "../views/Home";
import { Comics } from "../views/Comics";
import { Contact } from "../views/Contact";
import { AboutUs } from "../views/AboutUs";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

const RouterApp = () => {

    return (
        <>
            <BrowserRouter>
            <Header/>
            <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/comics" element={<Comics/>}/>
            <Route path="/contacto" element={<Contact/>}/>
            <Route path="/sobre-nosotros" element={<AboutUs/>}/>
            </Routes>
            <Footer/>
            </BrowserRouter>
        </>

    )
}

export {RouterApp}