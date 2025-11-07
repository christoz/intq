
function debounce(func, delay) {
    // TODO: Implement the debounce function
    // Hint: You'll need to use setTimeout and clearTimeout
    // Hint: You'll need to keep track of the timer ID
}


const searchPokemon = (query) => {
    console.log(`Searching for Pokemon: ${query}`);
    return fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`)
        .then(res => res.json())
        .then(data => {
            console.log(`Found: ${data.name} (Type: ${data.types.map(t => t.type.name).join(', ')})`);
            return data;
        })
        .catch(err => {
            console.log(`Pokemon "${query}" not found`);
        });
};

const debouncedSearch = debounce(searchPokemon, 300);


debouncedSearch('p');          
debouncedSearch('pi');         
debouncedSearch('pik');        
debouncedSearch('pika');       
debouncedSearch('pikachu');    


