import React from "react";
import {Link} from 'react-router-dom';

const Personagem = ({personagem}) => {
    return (
        <div className="cartao-personagem">
            <img src={sprites.front_default} alt={personagem.name}></img>
            <h3>{personagem.name}</h3>
            <p>{personagem.type}</p>
            <Link to={`/personagem/${personagem.id}`}>Ver detalhes</Link>
        </div>
    );
};

export default Personagem;