import './style.css'

import { useState } from 'react';
import { buscarCep } from '../../services/BuscarCep';

export default function Endereco() {

    const [cep, setCep] = useState('');
    const [endereco, setEndereco] = useState({
        rua: '',
        bairro: '',
        cidade: '',
        estado: ''
    });

    async function consultar() {
        try {
            const dados = await buscarCep(cep);

            setEndereco({
                rua: dados.logradouro,
                bairro: dados.bairro,
                cidade: dados.localidade,
                estado: dados.uf
            });

        } catch (error) {
            alert(error.message);
        }
    }

    return (
        <div className='main'>
            <div className='header'>
                <h1>Buscar Cep</h1>
                <div className='input'>
                    <input
                        type="text"
                        placeholder="Digite seu CEP"
                        maxLength={9}
                        value={cep}
                        onChange={(e) => setCep(e.target.value)}
                    />
                    <button type="button" onClick={consultar}>
                        Buscar CEP
                    </button>

                </div>
            </div>


            <div className="dados">
                <div className="dados-item">
                    <h3>Rua:</h3>
                    <h2>{endereco.rua}</h2>
                </div>

                <div className="dados-item">
                    <h3>Bairro:</h3>
                    <h2>{endereco.bairro}</h2>
                </div>

                <div className="dados-item">
                    <h3>Cidade:</h3>
                    <h2>{endereco.cidade}</h2>
                </div>

                <div className="dados-item">
                    <h3>Estado:</h3>
                    <h2>{endereco.estado}</h2>
                </div>
            </div>
        </div>
    );
}
