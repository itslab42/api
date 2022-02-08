export enum ColorCode {
  Reset = '\x1b[0m',
  Red = '\x1b[31m',
  Yellow = '\x1b[33m',
  Green = '\x1b[32m',
  Blue = '\x1b[34m'
}

export enum UserRole {
  GUEST = 'guest',
  USER = 'user',
  CUSTOMER = 'customer',
  ADMIN = 'admin',
  SYSTEM = 'system'
}

export enum UserStatus {
  UNVERIFIED,
  ACTIVE,
  BANNED
}

export enum HttpStatusCode {
  OK = 200,
  BAD_REQUEST = 400,
  NOT_FOUND = 404,
  INTERNAL_SERVER = 500
}
