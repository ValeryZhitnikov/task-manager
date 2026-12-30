export interface SignInResponse {
  message: string;
}

export interface SignOutResponse {
  message: string;
}

export interface CurrentUserResponse {
  userId: number;
  username: string;
}
