import { BaseModel } from './BaseModel';
import api from '../plugins/axios';

export class Book extends BaseModel {
  static baseUrl = 'books';

  static async storeWithCover<T>(data: FormData): Promise<T> {
    const response = await api.post<T>(`/${this.baseUrl}`, data, {
      headers: {
        'Content-Type': undefined,
      },
    });
    return response.data;
  }

  static async updateWithCover<T>(
    id: number | string,
    data: FormData,
  ): Promise<T> {
    data.append('_method', 'PUT');

    const response = await api.post<T>(`/${this.baseUrl}/${id}`, data, {
      headers: {
        'Content-Type': undefined,
      },
    });
    return response.data;
  }
}
