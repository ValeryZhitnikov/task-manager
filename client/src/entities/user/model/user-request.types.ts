export interface SignUpUserRequest {
  username: string;
  email: string;
  password: string;
}

export interface SignInRequest {
  identifier: string;
  password: string;
}
