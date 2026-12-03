import { useEffect, useState } from 'react';

function App() {
  const [dados, setDados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch('http://localhost:2026/alunos')
      .then((res) => {
        if (!res.ok) throw new Error('Falha ao buscar dados');
        return res.json();
      })
      .then((data) => {
        console.log('Dados recebidos do backend:', data); // Ajuda a ver a estrutura no F12
        setDados(data);
        setCarregando(false);
      })
      .catch((err) => {
        setErro(err.message);
        setCarregando(false);
      });
  }, []);

  if (carregando) return <p>Carregando...</p>;
  if (erro) return <p>Erro: {erro}</p>;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Dados do Backend</h1>
      <ul>
        {Array.isArray(dados) ? (
          dados.map((item, index) => (
            <li key={item.id ?? index}>
              Nome: {item.nome ?? JSON.stringify(item)} | Curso: {item.curso ?? JSON.stringify(item)}
            </li>
          ))
        ) : (
          <pre>{JSON.stringify(dados, null, 2)}</pre>
        )}
      </ul>
    </div>
  );
}

export default App;