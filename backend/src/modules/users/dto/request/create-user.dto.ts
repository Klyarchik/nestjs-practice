import { IsNotEmpty, IsNumber, IsString, MaxLength, MinLength } from "class-validator";

export class CreateUserDto {
  @IsString({ message: "Поле 'name' должно быть строкой" })
  @MinLength(5, { message: "Длина поля 'name' должна быть минимум 5 символов" })
  @IsNotEmpty({ message: "Name is required to create a user" })
  name!: string;

  @MaxLength(10, { message: "Длина поля 'bio' должна быть до 10 символов" })
  @IsNotEmpty({ message: "Bio is required to create a user" })
  bio!: string;

  @IsNumber({}, { message: "Поле 'age' должно быть числом" })
  @IsNotEmpty({ message: "Age is required to create a user" })
  age!: number;
}