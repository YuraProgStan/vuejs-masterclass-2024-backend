import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskEntity } from '../../db/index';
import { TaskCreateDto } from './dto/task.create.dto';

@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  async getAll(): Promise<TaskEntity[]> {
    return this.taskService.getAll();
  }

  @Get(':id')
  async getOne(@Param('id') id: string): Promise<TaskEntity | null> {
    return this.taskService.getById(id);
  }

  @Post()
  async create(@Body() dto: TaskCreateDto): Promise<TaskEntity | null> {
    return this.taskService.save(dto);
  }
}
