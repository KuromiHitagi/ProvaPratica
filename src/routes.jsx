import { BrowserRouter, Routes, Route } from "react-router";

import Home from "./pages/inicio/inicio.jsx";
import Mult from "./pages/mult/mult.jsx";
import Div from "./pages/div/div.jsx";


export default function Rotas() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/Multiplicar" element={<Mult/>} />
                <Route path="/Dividir" element={<Div/>} />
            </Routes>
        </BrowserRouter>
    )
}
