import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UserService {
  private readonly users: CreateUserDto[] = [
    { id: 1, name: 'Ale', age: 46, gender: 'Male', isMarried: true },
    { id: 2, name: 'Martín', age: 45, gender: 'Male', isMarried: false },
  ];

  getUsers() {
    return this.users;
  }

  getUserById(id: number) {
    return this.users.find((u) => u.id === id);
  }

  createUser(user: CreateUserDto) {
    this.users.push(user);
    console.log('Creado usuario: ', user);
    return user;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  updateUser(_id: number) {}

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  deleteUser(_id: number) {}
}
