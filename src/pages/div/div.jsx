import './div.scss'
import { useState } from 'react';
import { Link } from 'react-router'

export default function Dividir() {
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [result, setResult] = useState('');
  
    const calculate = () => {
      const n2 = parseFloat(num2);
      if (n2 === 0) {
        setResult('Erro: Divisão por zero');
      } else {
        const res = parseFloat(num1) / n2;
        setResult(res.toString());
      }
    };
    return (
        <div className='tudo-div'>
            <h2>Exercício B - Divisão</h2>
            <div className="apresentacao-div">
                <p>Informe os valores nos campos conforme abaixo para calcular a divisão deles</p>
            </div>
            <div className='calculo-div'>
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
                <Link className='links-a' to="/Multiplicar">Multiplicar</Link>
            </div>
        </div>
    )
}