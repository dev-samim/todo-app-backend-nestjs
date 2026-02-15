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
} from '@nestjs/common';
import { TodoService } from './todo.service';
import { CreateTodoDto, UpdateTodoDto } from './todo.dto';
import { MongoIdPipe } from 'src/common/pipe/mongo-id-pipe/mongo-id-pipe.pipe';

@Controller('todos')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @HttpCode(HttpStatus.CREATED)
  @Post()
  async createTodo(@Body() createTodoDto: CreateTodoDto) {
    const todo = await this.todoService.createTodo(createTodoDto);
    return {
      statusCode: HttpStatus.CREATED,
      message: 'New Todo Created',
      data: todo,
    };
  }

  @Get()
  async getAllTodo() {
    const todos = await this.todoService.getAllTodos();
    return {
      statusCode: HttpStatus.CREATED,
      data: todos,
    };
  }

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

  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  async deleteTodoById(@Param('id', MongoIdPipe) id: string) {
    return await this.todoService.deleteTodoById(id);
  }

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
