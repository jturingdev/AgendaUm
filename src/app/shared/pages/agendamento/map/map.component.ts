import { Component, OnInit } from '@angular/core';
import { Map, View, Feature } from 'ol';
import { fromLonLat, } from 'ol/proj';
import { OSM } from 'ol/source';
import { Tile as TileLayer, } from 'ol/layer';
import { Vector as VectorLayer } from 'ol/layer';
import { Vector as VectorSource } from 'ol/source';
import { Point } from 'ol/geom';
import { Style, Fill, Stroke, Text, Icon, Circle } from 'ol/style';
import { ImportsModule } from '../../../../imports';
import { map } from 'leaflet';
import { HttpClient } from '@angular/common/http';
import { response } from 'express';
// Então, você pode importar o JSON e usar a interface
// Atualize esta linha
import { estabelecimentosData } from '../../../../core/data/estabelecimentos';
import { EstabelecimentosData } from '../../../../core/data/estabelecimento-interface';



// Defina a interface para os dados do JSON

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [ImportsModule],
  template: `
    <p-card title="Localização do Usuário" styleClass="ui-card">
      <div id="map" class="map" style="width: 100%; height: 400px;"></div>
      <p-button label="Obter Localização" (click)="getLocation()"></p-button>
      <p-button label="Marcar Localização" (click)="markLocation()" [disabled]="!selectedLocation"></p-button>
      <div>
        <label for="radius">Raio de Proximidade (km): {{ proximityRadius }}</label>
        <p-slider [(ngModel)]="proximityRadius" [min]="1" [max]="50" (onChange)="updateHealthUnits()"></p-slider>
      </div>
    </p-card>
  `,
  styles: [
    `
      .map {
        width: 100%;
        height: 100%;
      }
    `,
  ],
})
export class MapComponent implements OnInit {
  private map!: Map;
  private userLocation!: { lon: number; lat: number };
  private vectorSource = new VectorSource();
  private vectorLayer = new VectorLayer({
    source: this.vectorSource,
  });
  selectedLocation: string | null = null;
  private proximityCircleFeature: Feature | null = null;
  proximityRadius: number = 10;
  private userMarkerFeature: Feature | null = null;
  private locationMarkerFeature: Feature | null = null;
  dadosEstabelecimentos: any;
  
  constructor(private http: HttpClient){

  }
  async ngOnInit(): Promise<void> {
    this.initMap();
    this.addManualHealthUnits();
  }
  private initMap() {
    this.map = new Map({
      target: 'map',
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
        this.vectorLayer,
      ],
      view: new View({
        center: fromLonLat([-47.9292, -5.0983]), // Coordenadas do Maranhão
        zoom: 12,
      }),
    });

    this.map.on('singleclick', (event) => {
      const coordinates = event.coordinate;
      this.selectedLocation = `Longitude: ${coordinates[0]}, Latitude: ${coordinates[1]}`;

      if (this.locationMarkerFeature) {
        this.vectorSource.removeFeature(this.locationMarkerFeature);
      }

      this.locationMarkerFeature = new Feature(new Point(coordinates));
      this.locationMarkerFeature.setStyle(this.createMarkerStyle('place-red')); // Ícone de local vermelho

      this.vectorSource.addFeature(this.locationMarkerFeature);

      // Atualiza o círculo de proximidade para o marcador vermelho
      this.updateProximityCircle(coordinates, 'red');
    });
  }
  async getLocation() {
    if (!navigator.geolocation) {
      alert('Geolocalização não é suportada por este navegador.');
      return;
    }

    try {
      const position = await this.getCurrentPosition();
      this.userLocation = {
        lon: position.coords.longitude,
        lat: position.coords.latitude,
      };

      this.centerMap(this.userLocation);
      this.addUserMarker(this.userLocation);
      await this.updateHealthUnits();
    } catch (error) {
      this.handleLocationError(error);
    }
  }

  private getCurrentPosition(): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject);
    });
  }

  private centerMap(location: { lon: number; lat: number }) {
    const userCoords = fromLonLat([location.lon, location.lat]);
    this.map.getView().setCenter(userCoords);
    this.map.getView().setZoom(15);
  }

  private addUserMarker(location: { lon: number; lat: number }) {
    const userCoords = fromLonLat([location.lon, location.lat]);
    
    if (this.userMarkerFeature) {
      this.vectorSource.removeFeature(this.userMarkerFeature);
    }

    this.userMarkerFeature = new Feature(new Point(userCoords));
    this.userMarkerFeature.setStyle(this.createMarkerStyle('location')); // Círculo para localização atual
    this.vectorSource.addFeature(this.userMarkerFeature);

    // Inicialmente, desenha o círculo de proximidade ao redor do marcador azul
    this.updateProximityCircle(userCoords, 'blue');
  }
  private updateProximityCircle(coordinates: any, color: string) {
    // Verifique se é azul ou vermelho para remover o círculo correto
    if (color === 'red') {
      if (this.proximityCircleFeature) {
        this.vectorSource.removeFeature(this.proximityCircleFeature);
      }
    }
  
    const radiusInMeters = this.proximityRadius * 1000; // Converter km para metros
    const circleStyle = new Style({
      fill: new Fill({
        color: color === 'blue' ? 'rgba(0, 0, 255, 0.1)' : 'rgba(255, 0, 0, 0.1)', // Azul ou vermelho transparente
      }),
      stroke: new Stroke({
        color: color === 'blue' ? 'blue' : 'red',
        width: 1,
      }),
    });
  
    // Crie o círculo com base na cor
    if (color === 'blue') {
      this.proximityCircleFeature = new Feature(new Point(coordinates));
      this.proximityCircleFeature.setGeometry(new Point(coordinates));
      this.proximityCircleFeature.setStyle(circleStyle);
      this.vectorSource.addFeature(this.proximityCircleFeature);
    } else {
      // Círculo vermelho específico para localizações clicadas
      const redCircleFeature = new Feature(new Point(coordinates));
      redCircleFeature.setGeometry(new Point(coordinates));
      redCircleFeature.setStyle(circleStyle);
      this.vectorSource.addFeature(redCircleFeature);
    }
  }
  private createMarkerStyle(type: string): Style {
    switch (type) {
      case 'location':
        return new Style({
          image: new Circle({
            radius: 10,
            fill: new Fill({ color: 'rgba(0, 0, 255, 0.6)' }), // Azul
          }),
        });
      case 'place-red':
        return new Style({
          image: new Circle({
            radius: 10,
            fill: new Fill({ color: 'rgba(255, 0, 0, 1)' }), // Vermelho
          }),
        });
      case 'hospital':
        return new Style({
          image: new Circle({
            radius: 15,
            fill: new Fill({ color: 'rgba(255, 255, 255, 1)' }), // Branco
          }),
          stroke: new Stroke({ color: 'red', width: 2 }), // Borda vermelha
          text: new Text({
            text: '+',
            fill: new Fill({ color: 'red' }),
            font: 'bold 40px sans-serif',
            offsetY: 3,
          }),
        });
      default:
        return new Style();
    }
  }
  private drawProximityCircle(location: { lon: number; lat: number }) {
    const radiusInMeters = this.proximityRadius * 1000; // Converter km para metros
    const userCoords = fromLonLat([location.lon, location.lat]);

    const circleFeature = new Feature(new Point(userCoords));
    circleFeature.setGeometry(new Point(userCoords));
    circleFeature.setStyle(new Style({
      fill: new Fill({
        color: 'rgba(0, 0, 255, 0.1)', // Círculo transparente
      }),
      stroke: new Stroke({
        color: 'blue',
        width: 1,
      }),
    }));

    this.vectorSource.addFeature(circleFeature);
  }
  private handleLocationError(error: unknown) {
    if (error instanceof GeolocationPositionError) {
      let errorMessage = '';

      switch (error.code) {
        case error.PERMISSION_DENIED:
          errorMessage = 'Usuário negou a solicitação de geolocalização. Por favor, habilite a permissão nas configurações do navegador.';
          break;
        case error.POSITION_UNAVAILABLE:
          errorMessage = 'A localização não está disponível no momento. Tente novamente mais tarde.';
          break;
        case error.TIMEOUT:
          errorMessage = 'A solicitação de geolocalização expirou. Verifique sua conexão com a internet ou tente novamente.';
          break;
        default:
          errorMessage = 'Ocorreu um erro desconhecido ao tentar obter a localização. Por favor, recarregue a página e tente novamente.';
          break;
      }

      alert(errorMessage);
      console.error('Erro de geolocalização:', error);
    } else {
      console.error('Erro desconhecido:', error);
    }
  }
  async updateHealthUnits() {
    if (this.userLocation) {
        try {
            this.addUserMarker(this.userLocation);
            const healthUnits = await this.fetchHealthUnits(
                this.userLocation.lat,
                this.userLocation.lon,
                this.proximityRadius
            );

            healthUnits.forEach(unit => {
                const unitCoords = fromLonLat([unit.lon, unit.lat]);
                const unitMarker = new Feature(new Point(unitCoords));
                unitMarker.setStyle(this.createMarkerStyle('hospital')); // Ícone do hospital
                this.vectorSource.addFeature(unitMarker);
            });
        } catch (error) {
            console.error('Erro ao atualizar unidades de saúde:', error);
        }
    }
}

  markLocation() {
    alert(`Localização marcada: ${this.selectedLocation}`);
  }
  async fetchHealthUnits(lat: number, lon: number, radius: number): Promise<any[]> {
    console.log(`Latitude: ${lat}, Longitude: ${lon}, Radius: ${radius}`);
    
    const overpassQuery = this.buildOverpassQuery(lat, lon, radius);

    try {
        // Remover a chamada para fetchCnesEstablishments
        const osmUnits = await this.fetchFromOsm(overpassQuery);
        return osmUnits; // Retornar apenas as unidades do OSM
    } catch (error: any) {
        console.error('Erro ao buscar unidades de saúde:', error.message || error);
        return [];
    }
}
private async fetchFromOsm(overpassQuery: string): Promise<any[]> {
  try {
      const response = await fetch('https://overpass-api.de/api/interpreter', {
          method: 'POST',
          body: overpassQuery,
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });

      if (!response.ok) {
          throw new Error('Erro ao buscar unidades de saúde no OpenStreetMap');
      }

      const data = await response.json();
      return this.parseOsmData(data);
  } catch (error: any) {
      console.error('Erro ao buscar unidades de saúde no OSM:', error.message || error);
      return [];
  }
}


// Remova a função fetchCnesEstablishments e qualquer chamada relacionada a ela
// Outras funções, como parseOsmData, permanecem as mesmas
private parseOsmData(data: any): any[] {
  return data.elements.map((element: any) => ({
      lon: element.lon,
      lat: element.lat,
      name: element.tags.name || 'Desconhecido',
      type: element.tags.amenity || 'Desconhecido',
  }));
}
private buildOverpassQuery(lat: number, lon: number, radius: number): string {
    return `
        [out:json];
        (
            node["amenity"="hospital"](around:${radius * 1000}, ${lat}, ${lon});
            node["amenity"="clinic"](around:${radius * 1000}, ${lat}, ${lon});
            node["amenity"="pharmacy"](around:${radius * 1000}, ${lat}, ${lon});
            node["amenity"="health_post"](around:${radius * 1000}, ${lat}, ${lon});
            node["amenity"="urgent_care"](around:${radius * 1000}, ${lat}, ${lon});
        );
        out body;
    `;
}
async fetchHealthUnitsInMaranhao(): Promise<any[]> {
    const lat = -5.415; // Latitude central do Maranhão
    const lon = -45.423; // Longitude central do Maranhão
    const radius = 200; // Raio em km para a busca

    return this.fetchHealthUnits(lat, lon, radius);
}


private addManualHealthUnits(): void {
  // Itera sobre os estabelecimentos
  estabelecimentosData.estabelecimentos.forEach((unit) => { 
    // Corrigir coordenadas [longitude, latitude]
    const unitCoords = [unit.long, unit.lat];
    console.log(`Longitude: ${unit.long}, Latitude: ${unit.lat}`);

    // Cria uma nova feature para cada unidade de saúde com coordenadas corretas
    const coords = fromLonLat([unit.long, unit.lat]);
    console.log(`Coordenadas convertidas para o mapa: ${coords}`);

    const healthUnitFeature = new Feature(new Point(coords));

    // Define o estilo do marcador
    healthUnitFeature.setStyle(this.createMarkerStyle('hospital'));

    // Adiciona informações relevantes como propriedades da feature
    healthUnitFeature.setProperties({
      codigoCnes: unit.codigo_cnes,
      nomeFantasia: unit.nome_fantasia,
      endereco: `${unit.endereco_estabelecimento}, ${unit.bairro_estabelecimento}, ${unit.codigo_cep_estabelecimento}`,
      turnoAtendimento: unit.descricao_turno_atendimento,
      possuiAtendimentoAmbulatorialSUS: unit.estabelecimento_faz_atendimento_ambulatorial_sus,
    });

    // Adiciona a feature à fonte de vetor
    this.vectorSource.addFeature(healthUnitFeature);
  });
}




}
