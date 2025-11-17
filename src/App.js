import React, { useState } from 'react';
import './App.css';

function App() {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');

  const calcularIMC = (e) => {
    e.preventDefault();
    
    if (!altura || !peso) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    const alturaMetros = altura / 100;
    const calculo = peso / (alturaMetros * alturaMetros);
    const imcCalculado = calculo.toFixed(2);
    
    setImc(imcCalculado);
    definirClassificacao(imcCalculado);
  };

  const definirClassificacao = (valorIMC) => {
    const imcNum = parseFloat(valorIMC);
    
    if (imcNum < 18.5) {
      setClassificacao('Abaixo do peso');
    } else if (imcNum >= 18.5 && imcNum < 25) {
      setClassificacao('Peso normal');
    } else if (imcNum >= 25 && imcNum < 30) {
      setClassificacao('Sobrepeso');
    } else if (imcNum >= 30 && imcNum < 35) {
      setClassificacao('Obesidade grau I');
    } else if (imcNum >= 35 && imcNum < 40) {
      setClassificacao('Obesidade grau II');
    } else {
      setClassificacao('Obesidade grau III');
    }
  };

  const limparCampos = () => {
    setAltura('');
    setPeso('');
    setImc(null);
    setClassificacao('');
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Calculadora de IMC</h1>
        
        <form onSubmit={calcularIMC} className="form">
          <div className="input-group">
            <label htmlFor="altura">Altura (cm):</label>
            <input
              type="number"
              id="altura"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
              placeholder="Ex: 175"
              min="100"
              max="250"
              required
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="peso">Peso (kg):</label>
            <input
              type="number"
              id="peso"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
              placeholder="Ex: 70"
              min="30"
              max="300"
              required
            />
          </div>
          
          <div className="button-group">
            <button type="submit" className="btn calcular">
              Calcular IMC
            </button>
            <button type="button" onClick={limparCampos} className="btn limpar">
              Limpar
            </button>
          </div>
        </form>

        {imc && (
          <div className="resultado">
            <h2>Resultado</h2>
            <p><strong>Seu IMC:</strong> {imc}</p>
            <p><strong>Classificação:</strong> {classificacao}</p>
          </div>
        )}

        <div className="tabela-imc">
          <h3>Tabela de Classificação do IMC</h3>
          <table>
            <thead>
              <tr>
                <th>IMC</th>
                <th>Classificação</th>
              </tr>
            </thead>
            <tbody>
              <tr className={classificacao === 'Abaixo do peso' ? 'destaque' : ''}>
                <td>Abaixo de 18,5</td>
                <td>Abaixo do peso</td>
              </tr>
              <tr className={classificacao === 'Peso normal' ? 'destaque' : ''}>
                <td>18,5 - 24,9</td>
                <td>Peso normal</td>
              </tr>
              <tr className={classificacao === 'Sobrepeso' ? 'destaque' : ''}>
                <td>25 - 29,9</td>
                <td>Sobrepeso</td>
              </tr>
              <tr className={classificacao === 'Obesidade grau I' ? 'destaque' : ''}>
                <td>30 - 34,9</td>
                <td>Obesidade grau I</td>
              </tr>
              <tr className={classificacao === 'Obesidade grau II' ? 'destaque' : ''}>
                <td>35 - 39,9</td>
                <td>Obesidade grau II</td>
              </tr>
              <tr className={classificacao === 'Obesidade grau III' ? 'destaque' : ''}>
                <td>Acima de 40</td>
                <td>Obesidade grau III</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
