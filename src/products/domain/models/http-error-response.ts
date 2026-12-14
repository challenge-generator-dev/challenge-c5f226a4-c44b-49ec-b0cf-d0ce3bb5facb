export type HttpErrorFields = Record<string, string>;

export interface HttpErrorDetail {
  code: string;
  message: string;
  fields?: HttpErrorFields;
}

export class HttpErrorResponse {
  public error: HttpErrorDetail;

  constructor(error: HttpErrorDetail);
  constructor(code: string, message: string, fields?: HttpErrorFields);
  constructor(
    errorOrCode: HttpErrorDetail | string,
    message?: string,
    fields?: HttpErrorFields
  ) {
    if (typeof errorOrCode === 'string') {
      this.error = {
        code: errorOrCode,
        message: message ?? '',
        fields
      };
      return;
    }

    this.error = {
      code: errorOrCode.code,
      message: errorOrCode.message,
      fields: errorOrCode.fields
    };
  }

  static from(error: HttpErrorDetail): HttpErrorResponse {
    return new HttpErrorResponse(error);
  }
}

export type HttpErrorBody = HttpErrorResponse;

function isStringRecord(value: unknown): value is HttpErrorFields {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  return Object.values(value).every((entry) => typeof entry === 'string');
}

export function isHttpErrorResponse(value: unknown): value is HttpErrorResponse {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  if (typeof candidate.error !== 'object' || candidate.error === null) {
    return false;
  }

  const error = candidate.error as Record<string, unknown>;

  return (
    typeof error.code === 'string' &&
    typeof error.message === 'string' &&
    (error.fields === undefined || isStringRecord(error.fields))
  );
}