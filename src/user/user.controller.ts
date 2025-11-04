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
import { createUserDto } from './dto/user.dto';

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
  create(@Body() createUserDto: createUserDto) {
    return this.userService.create(createUserDto);
  }
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() createUserDto: Partial<createUserDto>,
  ) {
    return this.userService.update(Number(id), createUserDto);
  }
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.userService.delete(Number(id));
  }
}
