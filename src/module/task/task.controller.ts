import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskEntity } from '../../db/index';
import { TaskCreateDto } from './dto/task.create.dto';
import { JwtAuthGuard, Public } from '@common/index';

@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}
  @Public()
  @Get()
  @UseGuards(JwtAuthGuard)
  async getAll(): Promise<TaskEntity[]> {
    return this.taskService.getAll();
  }

  @Public()
  @Get(':id')
  async getById(@Param('id') id: string): Promise<TaskEntity | null> {
    return this.taskService.getOne(id);
  }

  @Public()
  @Post()
  async create(@Body() dto: TaskCreateDto): Promise<TaskEntity | null> {
    return this.taskService.save(dto);
  }
}
