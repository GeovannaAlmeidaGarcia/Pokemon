import React, { useEffect, useState } from "react";
import { useParams } from 'react-router-dom';
import { fetchDados } from "../services/ServicoPersonagem";

const DetalhePersonagem = () => {
    const {id} = useParams();
    const [personagem, setPersonagem] = useState(null);

    useEffect(() => {
        const getDados = async () => {
            try{
                const data = await fetchDados(id);
                setPersonagem(data);
            } catch (error){
                alert('Personagem não encontrado');
            }
        };

        getDados();
    }, [id]);

    if (!personagem) return <div>Carregando...</div>

    return (
        <div>
            <h2>{personagem.name}</h2>
            <p>{personagem.height}</p>
            <p>{personagem.weight}</p>
            <p>{personagem.abilities}</p>
            <p>{personagem.stats}</p>
            <p>{personagem.abilities}</p>
            <img src={sprites.front_default} alt={personagem.name}></img>
            {/* <ul>
                <li><strong>Nome:</strong>{personagem.name}</li>
                <li><strong>Altura:</strong>{personagem.name}</li>
                <li><strong>Peso:</strong>{personagem.name}</li>
                <li><strong>Estatisticas</strong>{personagem.name}</li>
                <li><strong>Habilidades:</strong>{personagem.name}</li>
                <li><strong>Nome</strong>{personagem.name}</li>
            </ul> */}

            <button onClick={() => window.history.back()}>Voltar para Home</button>
        </div>
    );
};

export default DetalhePersonagem;