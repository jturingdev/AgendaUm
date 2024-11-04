// server.js
const express = require('express');
const fs = require('fs');
const cors = require('cors'); // Importa o pacote CORS
const app = express();
app.use(express.json());

const FILE_PATH = './src/assets/data/dashboard/appointment/ubs/urgency/urgencys.json';

app.use(cors({
    origin: 'http://localhost:4200', // Altere para o domínio que você deseja permitir
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Métodos permitidos
    allowedHeaders: ['Content-Type', 'Authorization'], // Cabeçalhos permitidos
}));

app.use(express.json()); // Para entender requisições JSON

// Rota para salvar urgência
app.post('/save-urgency', (req, res) => {
    const urgency = req.body;

    // Lê o arquivo JSON atual
    fs.readFile(FILE_PATH, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ message: 'Erro ao ler o arquivo' });
        }
        let urgencies = JSON.parse(data);
        urgencies.push(urgency);

        // Salva os dados atualizados no arquivo JSON
        fs.writeFile(FILE_PATH, JSON.stringify(urgencies, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: 'Erro ao salvar a urgência' });
            }
            res.status(200).json({ message: 'Urgência salva com sucesso!' });
        });
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
