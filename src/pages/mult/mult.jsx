import './mult.scss'
import { useState } from 'react';
import { Link } from 'react-router'

export default function Multiplicar() {
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [result, setResult] = useState('');
    
    const calculate = () => {
        const res = parseFloat(num1) * parseFloat(num2);
        setResult(res.toString());
    }
    return (
        <div className='tudo-mult'>
            <h2>Exercício A - Multiplicação</h2>
            <div className="apresentacao-mult">
                <p>Informe os valores nos campos conforme abaixo para calcular a multiplicação deles</p>
            </div>
            <div className='calculo-mult'>
                <h2>Número 01</h2>
                <input className='input' type="number" value={num1} onChange={(e) => setNum1(e.target.value)}/>

                <h2>Número 02</h2>
                <input className='input' type="number" value={num2} onChange={(e) => setNum2(e.target.value)}/>

                <button className='btn' onClick={calculate}>Calcular</button>
            </div>
            <div className="result">
                <p>Resultado: {result}</p>
            </div>
            <div className="links">
                <Link className='links-a' to="/">Início</Link>
                <Link className='links-a' to="/Dividir">Dividir</Link>
            </div>
        </div>
    )
}