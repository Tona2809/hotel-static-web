// models/resource.ts

export interface Resource<T> {
  model: T;
  _links: Record<string, any>;
  _options?: HALOptions;
}

export interface HALOptions {
  links: any[];
  title: string;
  properties: Record<string, any>;
  required: any[];
}
