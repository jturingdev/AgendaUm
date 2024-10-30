import axios from 'axios';

async function getCoordinates(address: string): Promise<[number, number] | null> {
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&addressdetails=1&limit=1`;

  try {
    const response = await axios.get(url);
    if (response.data.length > 0) {
      const { lat, lon } = response.data[0]; // Pegando a primeira correspondência
      return [parseFloat(lon), parseFloat(lat)];
    } else {
      console.error("Nenhuma correspondência encontrada para o endereço.");
      return null;
    }
  } catch (error) {
    console.error("Erro ao buscar coordenadas:", error);
    return null;
  }
}
