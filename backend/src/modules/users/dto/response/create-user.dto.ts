export interface CreateUserResponse {
  message: string,
  user: {
    name: string,
    bio: string,
    age: number
  }
}