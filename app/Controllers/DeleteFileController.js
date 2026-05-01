import fs from 'fs';
import path from 'path';
import CONSTANTS from '../../bootstrap/config.js';

export default function DeleteFileController(req, res) {
    try {
        const { name } = req.params;

        // Validar se o nome foi fornecido
        if (!name) {
            return res.status(400).json({
                erro: true,
                mensagem: 'Nome do arquivo é obrigatório'
            });
        }

        // Caminho do arquivo
        const filePath = path.join(CONSTANTS.DIR, 'storage', name);

        // Verificar se o arquivo existe
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({
                erro: true,
                mensagem: `Arquivo "${name}" não encontrado`
            });
        }

        // Deletar arquivo
        fs.unlinkSync(filePath);

        return res.status(200).json({
            sucesso: true,
            mensagem: `Arquivo "${name}" deletado com sucesso`,
            arquivo: name
        });

    } catch (erro) {
        console.error('Erro ao deletar arquivo:', erro);
        return res.status(500).json({
            erro: true,
            mensagem: 'Erro ao deletar arquivo',
            detalhes: erro.message
        });
    }
}