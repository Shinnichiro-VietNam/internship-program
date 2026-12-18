import { BaseModel } from './BaseModel';

export class Order extends BaseModel {
  static baseUrl = 'orders';

  static create<T>(body: {
    items: { book_id: number; quantity: number }[];
  }): Promise<T> {
    return this.store<T>(body);
  }
}
