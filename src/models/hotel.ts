export interface Hotel {
  id: number;
  name: string;
  address: string;
  city: string;
  country: string;
  rating: number;
  description?: string;
  imageUrl?: string;
}

export interface Resource<T> {
  model: T;
  _links?: Record<string, any>;
  _options?: any;
}