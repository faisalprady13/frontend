import {useEffect, useState} from "react";
import type {Character} from "../../types/types.ts";
import CharacterCard from "./CharacterCard.tsx";
import SearchBar from "./SearchBar.tsx";

function RickMorty() {
    const url = "https://rickandmortyapi.com/api/character/";

    const [characters, setCharacters] = useState<Character[]>([])
    const [search, setSearch] = useState<string>("")
    const filteredCharacters = characters
        .filter(character => character.name.toLowerCase().includes(search.toLowerCase()))

    useEffect(() => {
        async function fetchCharacter() {
            const response = await fetch(url);

            const data: { results: Character[] } = await response.json();
            setCharacters(data.results)
        }

        fetchCharacter().catch(console.error);
    }, []);
    
    return (
        <div>
            <SearchBar setSearch={setSearch}/>
            <div style={{display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr 1fr"}}>
                {
                    filteredCharacters.length > 0 ? filteredCharacters.map((character) => (
                        <CharacterCard {...character}/>)) : <div>not found</div>
                }
            </div>
        </div>
    );
}

export default RickMorty;