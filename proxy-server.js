const express = require('express');
const fetch = require('node-fetch');
const app = express();
const PORT = 3000;

// Middleware para permitir CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// Rota para buscar dados do CNES
app.get('/api/cnes/estabelecimentos', async (req, res) => {
  try {
    // Constrói a URL com os parâmetros de consulta
    const { codigo_tipo_unidade, codigo_uf, codigo_municipio, status, estabelecimento_possui_centro_cirurgico, estabelecimento_possui_centro_obstetrico, limit, offset } = req.query;

    // Formata a URL de consulta com os parâmetros
    const queryParams = new URLSearchParams({
      codigo_tipo_unidade,
      codigo_uf,
      codigo_municipio,
      status,
      estabelecimento_possui_centro_cirurgico,
      estabelecimento_possui_centro_obstetrico,
      limit,
      offset
    }).toString();

    // Faz a requisição para a API externa
    const response = await fetch(`https://apidadosabertos.saude.gov.br/cnes/estabelecimentos?${queryParams}`);
    
    // Verifica se a resposta é bem-sucedida
    if (!response.ok) {
      throw new Error('Erro ao buscar dados do CNES');
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).send('Erro ao buscar dados');
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});
