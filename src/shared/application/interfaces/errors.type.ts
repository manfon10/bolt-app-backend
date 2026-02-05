export interface ValidationType {
  field: string;
  constraint?: { [type: string]: string };
}

export interface SuccessResponse<T> {
  data?: T;
}

export interface ErrorResponse {
  name: string;
  message: string;
  validationErrors?: any;
  stack?: string;
}
