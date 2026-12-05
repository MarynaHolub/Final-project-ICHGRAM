
export interface IUser {
  name: string;
  username: string;
  email: string;
  password: string;
  avatar?: string;
  bio?: string;
  website?: string;
}

// Тело запроса при регистрации
export interface CreateUserBody {
  name: string;
  username: string;
  email: string;
  password: string;
}

// Тело запроса при входе
export interface LoginUserBody {
  login: string;
  password: string;
}

// Публичные данные пользователя (без пароля)
export interface PublicUser {
  _id: string;
  name: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  website?: string;
}
