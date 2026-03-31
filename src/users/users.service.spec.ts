import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) { }

  async create(createUserDto: CreateUserDto) {
    console.log("BODY:", createUserDto);
    const user = this.repo.create(createUserDto);
    return this.repo.save(user);
  }
  async findAll() {
    return await this.repo.find();
  }

  async findOne(id: number) {
    return await this.repo.findOneBy({ id });
  }

  async remove(id: number) {
    return await this.repo.delete(id);
  }
}