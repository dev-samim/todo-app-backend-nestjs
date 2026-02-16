import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  username: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;
}

export class UpdateUserDto{
  @IsOptional()
   @IsString()
   username: string;

  @IsOptional()
  @IsString()
  @MinLength(8)
  password: string;
}