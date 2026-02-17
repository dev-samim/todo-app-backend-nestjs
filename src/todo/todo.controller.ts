import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Get,
  Put,
  Param,
  Delete,
  NotFoundException,
  UseGuards,
  Req,
} from '@nestjs/common';
import { TodoService } from './todo.service';
import { CreateTodoDto, UpdateTodoDto } from './todo.dto';
import { MongoIdPipe } from 'src/common/pipe/mongo-id-pipe/mongo-id.pipe';
import { AuthGuard } from 'src/common/guard/auth/auth.guard';
import { Roles } from 'src/common/guard/roles/roles.decorator';
import { Role } from 'src/common/guard/roles/roles.enum';
import { RolesGuard } from 'src/common/guard/roles/roles.guard';


@Controller('todos')
@UseGuards(RolesGuard)
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.CREATED)
  @Post()
  async createTodo(@Body() createTodoDto: CreateTodoDto, @Req() req) {
    const todo = await this.todoService.createTodo(createTodoDto, req.user.id);
    return {
      statusCode: HttpStatus.CREATED,
      message: 'New Todo Created',
      data: todo,
    };
  }

  @UseGuards(AuthGuard)
  @Get()
  async getAllTodo(@Req() req) {
    const todos = await this.todoService.getAllTodos(req.user.id);
    return {
      statusCode: HttpStatus.OK,
      data: todos,
    };
  }

  
  @UseGuards(AuthGuard)
  @Put(':id')
  async updateTodoById(
    @Param('id', MongoIdPipe) id: string,
    @Body() updateTodo: UpdateTodoDto,
  ) {
    const todo = await this.todoService.updateTodoById(id, updateTodo);
    return {
      statusCode: HttpStatus.OK,
      data: todo,
    };
  }

  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  async deleteTodoById(@Param('id', MongoIdPipe) id: string) {
    return await this.todoService.deleteTodoById(id);
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  async findTodoById(@Param('id', MongoIdPipe) id: string) {
    const todo = await this.todoService.findTodoById(id);
    if (!todo) {
      throw new NotFoundException('Todo not found');
    }
    return {
      statusCode: HttpStatus.OK,
      data: todo,
    };
  }
}
