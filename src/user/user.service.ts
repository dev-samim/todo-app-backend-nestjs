import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema';
import { Model } from 'mongoose';
import { CreateUserDto, UpdateUserDto } from './user.dto';
import { HashService } from './hash.service';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private UserModel: Model<User>, private hashService : HashService) {}
  async createUser(userDto: CreateUserDto) {
    const user = new this.UserModel(userDto);
    await user.save();
    return user;
  }

  async findUserByEmail(email: string, password? : boolean) {
    if (password) {
      return this.UserModel.findOne({ email }).select("+password");
    }
    return this.UserModel.findOne({ email });
  }

  async findUserById(id: string) {
    return this.UserModel.findById(id);
  }

  async updateUser(id : string, updateUserDto : UpdateUserDto){
    if(updateUserDto.password){
      updateUserDto.password = await this.hashService.hash(updateUserDto.password)
    }
    return this.UserModel.findByIdAndUpdate(id, updateUserDto, {returnDocument : "after"})
  }

  async deleteUSer(id : string){
    return this.UserModel.findByIdAndDelete(id)
  }
}
