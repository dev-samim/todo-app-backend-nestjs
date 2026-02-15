import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Todo, TodoDocument } from './schemas/todo.schema';
import { Model } from 'mongoose';
import { CreateTodoDto, UpdateTodoDto } from './todo.dto';

@Injectable()
export class TodoService {
  constructor(@InjectModel(Todo.name) private TodoModel: Model<Todo>) {}

  async createTodo(todoData: CreateTodoDto): Promise<TodoDocument> {
    const todo = new this.TodoModel(todoData);
    await todo.save();
    return todo;
  }

  async getAllTodos() {
    const todos = this.TodoModel.find().lean();
    return todos;
  }

  async updateTodoById(id : string, updateTodo: UpdateTodoDto) {
    const todo = await this.TodoModel.findByIdAndUpdate(id, updateTodo, {returnDocument : "after"})
    if(!todo){
        throw new NotFoundException("Todo Not Found")
    }

    return todo
  }

  async deleteTodoById(id : string) {
    return await this.TodoModel.findByIdAndDelete(id)
  }

  async findTodoById(id : string){
    return await this.TodoModel.findById(id)
  }
}
