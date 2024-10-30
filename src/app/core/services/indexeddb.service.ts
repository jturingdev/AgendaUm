import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class IndexeddbService {
  private db!: IDBDatabase;
  private readonly dbName = 'AgendamentoDB';
  private readonly storeName = 'DadosTemporarios';

  constructor() {
    this.initDb();
  }

  private initDb() {
    if (!('indexedDB' in window)) {
        console.error('This browser doesn\'t support IndexedDB');
        return; // Sai do método se indexedDB não estiver disponível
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

    request.onerror = (event) => {
        console.error('Database error:', event);
    };
}


  public saveTemporaryData(data: any) {
    const transaction = this.db.transaction([this.storeName], 'readwrite');
    const store = transaction.objectStore(this.storeName);
    store.add(data);
  }

  public clearTemporaryData() {
    const transaction = this.db.transaction([this.storeName], 'readwrite');
    const store = transaction.objectStore(this.storeName);
    store.clear();
  }

  public getTemporaryData(): Promise<any[]> {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([this.storeName], 'readonly');
      const store = transaction.objectStore(this.storeName);
      const request = store.getAll();

      request.onsuccess = () => {
        resolve(request.result);
      };
      request.onerror = (event) => {
        reject(new Error('Failed to retrieve data from IndexedDB'));
      };
    });
  }
}
