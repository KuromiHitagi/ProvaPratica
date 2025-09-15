import './inicio.scss'
import { Link } from 'react-router'

export default function Home() {
    return (
        <div className='tudo'>
            <div className="apresentacao">
                <h1>Nicolas Freitas Souza</h1>
                <h1>Informática A</h1>
            </div>
            <div className="links">
                <Link className='links-a' to="/Multiplicar">Multiplicar</Link>
                <Link className='links-a' to="/Dividir">Dividir</Link>
            </div>
        </div>
    )
}