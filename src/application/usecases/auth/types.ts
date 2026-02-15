export type Credentials = {
  email: string;
  password: string;
};

export type LoginResult = {
  token: string;
};

export interface AuthRepository {
  login(credentials: Credentials): Promise<LoginResult>;
}
