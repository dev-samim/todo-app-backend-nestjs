import {
  Body,
  ConflictException,
  Controller,
  HttpStatus,
  Post,
  Get,
  UseGuards,
  Req,
  UnauthorizedException,
  Put,
  Delete,
  HttpCode,
} from '@nestjs/common';
import { CreateUserDto, UpdateUserDto } from './user.dto';
import { UserService } from './user.service';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcrypt';
import { AuthGuard } from 'src/common/guard/auth/auth.guard';
import { HashService } from './hash.service';

@Controller('users')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private configService: ConfigService,
    private hashService : HashService
  ) {}

  @Post()
  async createUsers(@Body() createUserDto: CreateUserDto) {
    //find user exists or not
    const isExists = await this.userService.findUserByEmail(
      createUserDto.email,
    );

    if (isExists) {
      throw new ConflictException('Email already exists!!');
    }
    //hash password
    const hashPassword = await this.hashService.hash(createUserDto.password)

    //create a new user
    const user = await this.userService.createUser({
      username: createUserDto.username,
      email: createUserDto.email,
      password: hashPassword,
    });

    return {
      statusCode: HttpStatus.CREATED,
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    };
  }

  @UseGuards(AuthGuard)
  @Get("me")
  async getCurrentUser(@Req() req) {
    const user = await this.userService.findUserById(req.user.id);
    if (!user) {
      throw new UnauthorizedException();
    }
    return {
      statusCode: HttpStatus.OK,
      data: user,
    };
  }

  @UseGuards(AuthGuard)
  @Put("me")
  async updateUser(@Req() req, @Body() updateUserDto : UpdateUserDto){
     const user = await this.userService.findUserById(req.user.id);
     if (!user) {
      throw new UnauthorizedException();
    }
    const updatedUser = await this.userService.updateUser(user.id, updateUserDto)
    return {
      statusCode : HttpStatus.OK,
      data : {
        id : updatedUser?._id,
        username : updatedUser?.username,
        email : updatedUser?.email
      }
    }
  }

  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(AuthGuard)
  @Delete("me")
  async deleteUser(@Req() req){
    await this.userService.deleteUSer(req.user.id)
    return
  }
}
