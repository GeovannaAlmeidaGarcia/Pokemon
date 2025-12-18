import React from "react";
import { fetchDados } from "../services/ServicoPersonagem";


const BarraPesquisa = ({onSearch, id, name, setId, setName}) => {

    const handleSerch = () => {
        onSearch
    };

    return (
        <div className="container">
            <input className="caixa-txt" type="text" placeholder="Digite o id do personagem" value={id}
            onChange={(e) => setId(e.target.value)}>
            </input>

            <input className="caixa-txt" type="text" placeholder="Digite o nome do personagem" value={name}
            onChange={(e) => setName(e.target.value)}>
            </input>

            <button className="botao" onClick={handleSerch}>Buscar</button>

        </div>
    );

};

export default BarraPesquisa;