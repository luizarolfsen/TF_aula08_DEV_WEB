import fs from 'fs';
import path from 'path';
import CONSTANTS from '../../bootstrap/config.js';

export default function CreateFileController(req, res) {
    try {
        const { name, content } = req.body;

        // Validar se nome e conteúdo foram fornecidos
        if (!name || !content === undefined) {
            return res.status(400).json({
                erro: true,
                mensagem: 'Nome e conteúdo são obrigatórios'
            });
        }

        // Caminho do arquivo
        const filePath = path.join(CONSTANTS.DIR, 'storage', name);

        // Criar arquivo
        fs.writeFileSync(filePath, content, 'utf-8');

        return res.status(201).json({
            sucesso: true,
            mensagem: `Arquivo "${name}" criado com sucesso`,
            arquivo: name
        });

    } catch (erro) {
        console.error('Erro ao criar arquivo:', erro);
        return res.status(500).json({
            erro: true,
            mensagem: 'Erro ao criar arquivo',
            detalhes: erro.message
        });
    }
}