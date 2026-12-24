import { Link } from "react-router-dom"


const Header = () =>{

    return (
        <header>
            <nav>
                <ul>
                    <li><Link to='/'>Inicio</Link></li>
                    <li><Link to='/comics'>Comics</Link></li>
                    <li><Link to='/contacto'>Contacto</Link></li>
                    <li><Link to='/sobre-nosotros'>Sobre nosotros</Link></li>
                </ul>  
            </nav>
        </header>
    )
}

export {Header}