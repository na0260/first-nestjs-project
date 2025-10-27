import { Injectable, NotFoundException } from '@nestjs/common';
import { response } from 'express';

@Injectable()
export class UserService {
  private users = [
    {
      id: 1,
      name: 'John',
      age: 30,
    },
    {
      id: 2,
      name: 'Jane',
      age: 25,
    },
  ];

  read() {
    return this.users;
  }
  readOne(id: number) {
    const user = this.users.find((user) => user.id === id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  create(data: { name: string; age: number }) {
    const newUser = {
      id: this.users.length + 1,
      ...data,
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, data: Partial<{ name: string; age: number }>) {
    const user = this.users.find((user) => user.id === id);
    console.log(user);
    if (!user) throw new NotFoundException('User not found');
    Object.assign(user, data);
    return { message: 'User updated successfully', user };
  }

  delete(id: number) {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) throw new NotFoundException('User not found');
    this.users.splice(index, 1);
    return { message: 'User deleted successfully' };
  }
}
