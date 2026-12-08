import './style.css'

import { useEffect, useState } from 'react';

export default function BuscarCep() {

    const [cep, setCep] = useState('');
    const [endereco, setEndereco] = useState({
        rua: '',
        bairro: '',
        cidade: '',
        estado: ''
    });

    useEffect(() => {

    const cepLimpo = cep.replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
        return;
    }

    async function consultarCep() {
        const resposta = await fetch(
            `https://viacep.com.br/ws/${cepLimpo}/json/`
        );

        const dados = await resposta.json();

        setEndereco({
            rua: dados.logradouro,
            bairro: dados.bairro,
            cidade: dados.localidade,
            estado: dados.uf
        });

        }

        consultarCep();

    }, [cep]);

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
