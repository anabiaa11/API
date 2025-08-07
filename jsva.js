const pontosTuristicos = [
  {
    nome: "The Alamo",
    cidade: "San Antonio",
    coords: [29.425967, -98.486142],
    imagem: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/The_Alamo_-_San_Antonio%2C_Texas.JPG/640px-The_Alamo_-_San_Antonio%2C_Texas.JPG"
  },
  {
    nome: "Fort Worth Stockyards",
    cidade: "Fort Worth",
    coords: [32.7886, -97.3484],
    imagem: "https://www.fortworthstockyards.org/sites/default/files/styles/news_large/public/2019-08/stockyards.jpg"
  },
  {
    nome: "Texas Ranger Hall of Fame",
    cidade: "Waco",
    coords: [31.5525, -97.1131],
    imagem: "https://www.texasranger.org/wp-content/uploads/2020/01/museum-exterior.jpg"
  },
  {
    nome: "Frontier Times Museum",
    cidade: "Bandera",
    coords: [29.7261, -99.0734],
    imagem: "https://upload.wikimedia.org/wikipedia/commons/3/32/Six_Guns_%26_Shady_Ladies.jpg"
  },
  {
    nome: "Pioneer Town",
    cidade: "Wimberley",
    coords: [29.9941, -98.0932],
    imagem: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Pioneer_Town_in_Texas.jpg"
  }
];

// Inicialização do mapa
const map = L.map('map').setView([31.5, -99.3], 6);

// Estilo do mapa
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; OpenStreetMap contributors & CartoDB',
}).addTo(map);

// Marcadores personalizados
pontosTuristicos.forEach(ponto => {
  const marker = L.marker(ponto.coords).addTo(map);
  marker.bindPopup(`
    <strong>${ponto.nome}</strong><br>
    <em>${ponto.cidade}</em><br>
    <img src="${ponto.imagem}" width="200" style="margin-top:5px;">
  `);
});
