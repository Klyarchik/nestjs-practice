import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/request/create-user.dto';
import { CreateUserResponse } from './dto/response/create-user.dto';

@Injectable()
export class UsersService {
  getAllUsers(): string[] {
    return [
      "Alex",
      "Bob",
      "Charlie",
      "David"
    ];
  }

  createUser(body: CreateUserDto ): CreateUserResponse {
    return { message: 'User created successfully', user: body };
  }
}
