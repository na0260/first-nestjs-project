import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get()
  read() {
    return this.userService.read();
  }
  @Get(':id')
  readOne(@Param('id') id: string) {
    return this.userService.readOne(Number(id));
  }
  @Post()
  create(@Body() data: { name: string; age: number }) {
    return this.userService.create(data);
  }
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() data: Partial<{ name: string; age: number }>,
  ) {
    return this.userService.update(Number(id), data);
  }
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.userService.delete(Number(id));
  }
}
