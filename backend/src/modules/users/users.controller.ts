import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/request/create-user.dto';
import type { CreateUserResponse } from './dto/response/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('yo')
  getAllUsers(): string[] {
    return this.usersService.getAllUsers();
  }

  @Post('create')
  createUser(@Body() body: CreateUserDto): CreateUserResponse {
    return this.usersService.createUser(body);
  }
}
