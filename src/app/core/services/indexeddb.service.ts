import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class IndexeddbService {
  private db!: IDBDatabase;
  private readonly dbName = 'AgendamentoDB';
  private readonly storeName = 'DadosTemporarios';
  public urgencys: any[] = [];


  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.initDb();
    }
  }

  // Função para inicializar o banco de dados e criar o objeto de armazenamento
  private initDb() {
    if (isPlatformBrowser(this.platformId)) {
    const db = window.indexedDB;
    if (!('indexedDB' in window)) {
      console.error('Este navegador não suporta IndexedDB');
      return;
    }

    const request = indexedDB.open(this.dbName, 1);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(this.storeName)) {
        db.createObjectStore(this.storeName, { keyPath: 'id', autoIncrement: true });
      }
    };

    request.onsuccess = (event) => {
      this.db = (event.target as IDBOpenDBRequest).result;
    };

    request.onerror = () => {
      console.error('Erro ao abrir o banco de dados IndexedDB');
    };
  }
}

// Função para abrir o banco de dados IndexedDB
  // Função para abrir o banco de dados IndexedDB
  async openDatabase(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      if (isPlatformBrowser(this.platformId)) {
        const request = indexedDB.open('agendaumDB', 1);

        request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
          const db = (event.target as IDBOpenDBRequest).result;
          if (!db.objectStoreNames.contains('urgencyStore')) {
            db.createObjectStore('urgencyStore', { keyPath: 'id', autoIncrement: true });
          }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      } else {
        reject('IndexedDB não disponível no lado do servidor');
      }
    });
  }

  // Função para buscar dados da IndexedDB
  async getUrgencysFromDB(): Promise<any[]> {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const db = await this.openDatabase();
        return new Promise((resolve, reject) => {
          const transaction = db.transaction('urgencyStore', 'readonly');
          const store = transaction.objectStore('urgencyStore');
          const request = store.getAll();
  
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(request.error);
        });
      } catch (error) {
        return Promise.reject('Erro ao abrir o banco de dados: ' + error);
      }
    } else {
      return Promise.reject('IndexedDB não disponível no lado do servidor');
    }
  }
  



 // Função para salvar dados na IndexedDB
 async saveUrgencysToDB(urgencys: any[]): Promise<void> {
  if (isPlatformBrowser(this.platformId)) {
    const db = await this.openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('urgencyStore', 'readwrite');
      const store = transaction.objectStore('urgencyStore');
      store.clear();
      for (const urgency of urgencys) {
        store.add(urgency);
      }
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  } else {
    return Promise.reject('IndexedDB não disponível no lado do servidor');
  }
}



// Sempre que você quiser salvar os dados atualizados, use:
async saveUrgencys() {
  try {
      await this.saveUrgencysToDB(this.urgencys);
  } catch (error) {
      console.error('Erro ao salvar urgencys no IndexedDB:', error);
  }
}

    // Função para adicionar dados temporários ao store
    public saveTemporaryData(data: any): Promise<void> {
      if (isPlatformBrowser(this.platformId)) {
        return new Promise((resolve, reject) => {
          const transaction = this.db.transaction([this.storeName], 'readwrite');
          const store = transaction.objectStore(this.storeName);
          const request = store.add(data);
  
          request.onsuccess = () => resolve();
          request.onerror = () => reject(new Error('Erro ao salvar dados temporários no IndexedDB'));
        });
      } else {
        return Promise.reject('IndexedDB não disponível no lado do servidor');
      }
    }

  // Função para limpar todos os dados temporários do store
    public clearTemporaryData(): Promise<void> {
      if (isPlatformBrowser(this.platformId)) {
        return new Promise((resolve, reject) => {
          const transaction = this.db.transaction([this.storeName], 'readwrite');
          const store = transaction.objectStore(this.storeName);
          const request = store.clear();
  
          request.onsuccess = () => resolve();
          request.onerror = () => reject(new Error('Erro ao limpar dados temporários no IndexedDB'));
        });
      } else {
        return Promise.reject('IndexedDB não disponível no lado do servidor');
      }
    }
    private isIndexedDbAvailable(): boolean {
      if (typeof window !== 'undefined' && 'indexedDB' in window) {
        return true;
      }
      return false;
    }
    
  

  // Função para buscar todos os dados temporários do store
 
    // Função para buscar todos os dados temporários do store
    public getTemporaryData(): Promise<any[]> {
      if (isPlatformBrowser(this.platformId)) {
        return new Promise((resolve, reject) => {
          const transaction = this.db.transaction([this.storeName], 'readonly');
          const store = transaction.objectStore(this.storeName);
          const request = store.getAll();
  
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(new Error('Erro ao recuperar dados temporários do IndexedDB'));
        });
      } else {
        return Promise.reject('IndexedDB não disponível no lado do servidor');
      }
    }
}