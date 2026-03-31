  import { Injectable } from '@nestjs/common';
  import { CreateUserDto } from './dto/create-user.dto';
  import { UpdateUserDto } from './dto/update-user.dto';
  import { InjectRepository } from '@nestjs/typeorm';
  import { Repository } from 'typeorm';
  import { User } from './entities/user.entity';

  @Injectable()
  export class UsersService {
      constructor(
        @InjectRepository(User)
        private repo: Repository<User>,
      ) {}

      async create(createUserDto: CreateUserDto) {
        const user = this.repo.create({
          username: createUserDto.identifiant,
          password: createUserDto.pwd,
        });
        return this.repo.save(user);
      }

      async findAll() {
        return this.repo.find();
      }
      async findOne(id: number) {
        return this.repo.findOneBy({ id });
      }

      async remove(id: number) {
        return this.repo.delete(id);
      }
      async truncate() {
        return this.repo.query('truncate table "Users" restart identity cascade;');
      }
  }
