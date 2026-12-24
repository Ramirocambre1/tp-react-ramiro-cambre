import { BrowserRouter,Routes,Route } from "react-router-dom";
import { Home } from "../views/Home";
import { Comics } from "../views/Comics";
import { Contact } from "../views/Contact";
import { AboutUs } from "../views/AboutUs";

const RouterApp = () => {

    return (
        <>
            <BrowserRouter>
            <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/comics" element={<Comics/>}/>
            <Route path="/contacto" element={<Contact/>}/>
            <Route path="/sobre-nosotros" element={<AboutUs/>}/>
            </Routes>
            </BrowserRouter>
        </>

    )
}

export {RouterApp}