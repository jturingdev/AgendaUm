import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocationService {

  constructor() { }

  // Função para obter a localização do usuário
  getUserLocation(): void {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;

          // Aqui você pode usar a latitude e longitude conforme necessário
          console.log(`Localização do usuário: Latitude: ${latitude}, Longitude: ${longitude}`);
        },
        (error) => {
          console.error("Erro ao obter a localização: ", error);
          // Aqui você pode lidar com o erro, como mostrar uma mensagem ao usuário
        }
      );
    } else {
      console.error("Geolocalização não é suportada neste navegador.");
      // Aqui você pode informar ao usuário que a geolocalização não é suportada
    }
  }
}
