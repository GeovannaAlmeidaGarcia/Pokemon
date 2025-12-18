import React, { useState } from "react";
import BarraPesquisa from "../components/BarraPesquisa";
import Personagem from "../components/Personagem";
import { fetchDados } from "../services/ServicoPersonagem";

const Home = () => {
    const [personagens, setPersonagem] = useState([]);
    const [name, setName] = useState("");
    const [id, setId] = useState("");
    
    const handleSearch = async () => {
        try {
            const persoData = await fetchDados(name, id);
            setPersonagem([persoData]);
        } catch (error) {
            alert("Erro!");
        }
    };

    return (
        <div>
            <h1>Personagens Pokemon</h1>
            <BarraPesquisa name={name} setName={setName} id={id} setId={setId} onSearch={handleSearch}></BarraPesquisa>
            <div>
                {personagens.length > 0 ? (
                    personagens.map((personagem) => <Personagem key={personagem.id} personagem={personagem} />)
                ) : (
                    <p>Tente novamente</p>
                )}
            </div>
        </div>
    );
};

export default Home;