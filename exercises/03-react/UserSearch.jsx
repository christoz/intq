import React, { useState, useEffect } from 'react';


function UserSearch() {
    const [searchTerm, setSearchTerm] = useState('');
    const [pokemon, setPokemon] = useState([]);


    useEffect(() => {
         setTimeout(() => {
            if (searchTerm.length > 0) {
                fetch(`https://pokeapi.co/api/v2/pokmon/${searchTerm.toLowerCase()}`)
                    .then(res => res.json())
                    .then(data => setPokemon([data]))
            } else {
                fetch('https://pokeapi.co/api/v2/pokemon?limit=10')
                    .then(res => res.json())
                    .then(data => setPokemon(data.results));
            }
        }, 500);

    });

    
    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };


    return (
        <div className="user-search">
            <input
                type="text"
                placeholder="Search Pokemon (e.g., pikachu, charizard)..."
                value={searchTerm}
                onChange={handleSearch}
            />
            

            <ul>
                {pokemon.map((p) => (

                    <li>
                        {p.name} {p.id && `(#${p.id})`}
                    </li>
                ))}
            </ul>
        </div>
    );
}


export default UserSearch;


