import { Injectable, NotFoundException } from '@nestjs/common';
import { UserInterface } from './interfaces/user.interface';
import { createUserDto } from './dto/user.dto';

@Injectable()
export class UserService {
  private users: UserInterface[] = [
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

  read(): UserInterface[] {
    return this.users;
  }
  readOne(id: number): UserInterface {
    const user = this.users.find((user) => user.id === id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  create(createUserDto: createUserDto): UserInterface {
    const newUser: UserInterface = {
      id: this.users.length + 1,
      ...createUserDto,
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, createUserDto: Partial<createUserDto>): object {
    const user = this.users.find((user) => user.id === id);
    console.log(user);
    if (!user) throw new NotFoundException('User not found');
    Object.assign(user, createUserDto);
    return { message: 'User updated successfully', user };
  }

  delete(id: number): object {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) throw new NotFoundException('User not found');
    this.users.splice(index, 1);
    return { message: 'User deleted successfully' };
  }
}
