const BASEROW_TOKEN = 'nhg3j7C6oD37cs9NObD3PI4fQd5HNf3L';
const TABLE_ID = '550282';
const BASE_URL = 'https://api.baserow.io/api/database';

export interface BaserowPrayer {
  id: number;
  "Nama Do'a": string;
  "Kalimat Do'a": string;
  "Arti Do'a": string;
}

export interface Prayer {
  id: number;
  name: string;
  arabic: string;
  translation: string;
}

class BaserowApiService {
  private headers = {
    'Authorization': `Token ${BASEROW_TOKEN}`,
    'Content-Type': 'application/json',
  };

  async getFields() {
    try {
      const response = await fetch(`${BASE_URL}/fields/table/${TABLE_ID}/`, {
        method: 'GET',
        headers: this.headers,
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching fields:', error);
      throw error;
    }
  }

  async getPrayers(page: number = 1, size: number = 6): Promise<{ results: Prayer[], count: number, next: string | null, previous: string | null }> {
    try {
      const response = await fetch(`${BASE_URL}/rows/table/${TABLE_ID}/?user_field_names=true&page=${page}&size=${size}`, {
        method: 'GET',
        headers: this.headers,
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Transform Baserow data to our Prayer interface
      const transformedResults = data.results.map((item: BaserowPrayer) => ({
        id: item.id,
        name: item["Nama Do'a"] || '',
        arabic: item["Kalimat Do'a"] || '',
        translation: item["Arti Do'a"] || '',
      }));

      return {
        results: transformedResults,
        count: data.count,
        next: data.next,
        previous: data.previous,
      };
    } catch (error) {
      console.error('Error fetching prayers:', error);
      throw error;
    }
  }

  async getPrayerById(id: number): Promise<Prayer | null> {
    try {
      const response = await fetch(`${BASE_URL}/rows/table/${TABLE_ID}/${id}/?user_field_names=true`, {
        method: 'GET',
        headers: this.headers,
      });
      
      if (!response.ok) {
        if (response.status === 404) {
          return null;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: BaserowPrayer = await response.json();
      
      return {
        id: data.id,
        name: data["Nama Do'a"] || '',
        arabic: data["Kalimat Do'a"] || '',
        translation: data["Arti Do'a"] || '',
      };
    } catch (error) {
      console.error('Error fetching prayer by ID:', error);
      throw error;
    }
  }
}

export const baserowApi = new BaserowApiService();