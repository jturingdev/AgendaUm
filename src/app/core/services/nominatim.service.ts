import { Injectable } from '@angular/core';
import axios from 'axios';

@Injectable({
  providedIn: 'root'
})
export class NominatimService {

  constructor() { }

  /**
   * Obtém as coordenadas (longitude, latitude) para um endereço fornecido.
   * @param address - O endereço a ser geocodificado.
   * @returns Um array contendo [longitude, latitude] ou null se não encontrado.
   */
  async getCoordinates(address: string): Promise<[number, number] | null> {
    if (!address) {
      console.error("Endereço inválido.");
      return null;
    }
  
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&addressdetails=1&limit=1`;
  
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'SeuNomeDeApp/1.0'
        }
      });
      
      console.log("Resposta do Nominatim:", response.data); // Log da resposta
  
      if (response.data.length > 0) {
        const { lat, lon } = response.data[0]; 
        return [parseFloat(lon), parseFloat(lat)];
      } else {
        console.error("Nenhuma correspondência encontrada para o endereço.");
        return null;
      }
    } catch (error) {
      console.error("Erro ao buscar coordenadas:", error);
      throw new Error("Erro ao buscar coordenadas");
    }
  }
  
}
