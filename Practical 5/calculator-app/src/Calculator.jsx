import React, { useState } from 'react';
import './Calculator.css';

const Calculator = () => {
    const [expression, setExpression] = useState('');
    const [result, setResult] = useState('');

    const handleClick = (value) => {
        if (value === '=') {
            try {
                const evalResult = eval(expression);
                setResult(evalResult);
            } catch {
                setResult('Error');
            }
        } else if (value === 'DEL') {
            setExpression(expression.slice(0, -1));
            setResult('');
        } else {
            setExpression(prev => prev + value);
            setResult('');
        }
    };

    return (
        <div className="calculator">
            <div className="display">
                <div className="result">{result !== '' && `(${result})`}</div>
                <div className="expression">{expression}</div>
            </div>
            <div className="buttons">
                {['/', '*', '+', '-', 'DEL'].map(btn => (
                    <button key={btn} className="operator" onClick={() => handleClick(btn)}>{btn}</button>
                ))}
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0, '.', '='].map(btn => (
                    <button key={btn} onClick={() => handleClick(btn.toString())}>{btn}</button>
                ))}
            </div>
        </div>
    );
};

export default Calculator;
