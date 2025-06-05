const fetchBtn = document.getElementById('fetch-btn');
const axiosBtn = document.getElementById('axios-btn');
const dataContainer = document.getElementById('data-container');

// Función para renderizar personajes
function renderCharacters(characters, getImage = char => char.imageUrl || char.image) {
  dataContainer.innerHTML = ''; // Limpiar el contenedor antes de renderizar
  characters.forEach(character => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <h3>${character.name}</h3>
      <img src="${getImage(character)}" alt="${character.name}">
    `;
    dataContainer.appendChild(card);
  });
}

// Fetch: Pokemon
fetchBtn.addEventListener('click', () => {
  fetch('https://pokeapi.co/api/v2/pokemon?limit=30')
    .then(res => res.json())
    .then(data => {
      // Hacer una solicitud por cada Pokémon
      const promises = data.results.map(pokemon =>
        fetch(pokemon.url).then(res => res.json())
      );
      return Promise.all(promises);
    })
    .then(pokemonData => {
      renderCharacters(pokemonData, p => p.sprites.front_default);
    })
    .catch(err => {
      console.error('Error con Fetch:', err);
      dataContainer.textContent = 'No se pudo obtener información.';
    });
});

// Axios: Disney
axiosBtn.addEventListener('click', () => {
  axios.get('https://api.disneyapi.dev/character')
    .then(response => {
      const characters = response.data.data;
      renderCharacters(characters, char => char.imageUrl);
    })
    .catch(err => {
      console.error('Error con Axios:', err);
      dataContainer.textContent = 'No se pudo obtener información.';
    });
});
