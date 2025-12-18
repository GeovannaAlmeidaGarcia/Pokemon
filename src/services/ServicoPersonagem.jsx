const API_URL = "https://pokeapi.co/api/v2/";

export const fetchDados = async (id, name = '') => {
    try{
        const response = await fetch(`${API_URL}${id}?name=${name}`);
        if (!response.ok) throw new Error("Personagem não encontrado");
        return await response.json();
    }   catch (error) {
        throw error;
    }
};