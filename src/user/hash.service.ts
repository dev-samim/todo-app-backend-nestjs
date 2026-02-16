import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcrypt';

@Injectable()
export class HashService {
  constructor(private configService: ConfigService) {}
  async hash(str : string){
    const salt = Number(this.configService.get('SALT_OR_ROUNDS'));
    const hashString = await bcrypt.hash(str, salt);
    return hashString
  }

  async verify(str, hashString){
    const result = await bcrypt.compare(str, hashString)
    return result
  }
}
