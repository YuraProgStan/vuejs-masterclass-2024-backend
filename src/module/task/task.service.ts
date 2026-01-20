import { Injectable, BadRequestException } from '@nestjs/common';
import { TaskRepository } from './task.repository';
import { TaskEntity } from '../../db/index';
import { TaskCreateDto } from './dto/task.create.dto';
import { TaskUpdateDto } from './dto/task.update.dto';

@Injectable()
export class TaskService {
  constructor(private taskRepository: TaskRepository) { }
  async getAll(): Promise<TaskEntity[]> {
    try {
      return await this.taskRepository.getAll({
        relations: [{ name: 'projects', select: ['id', 'name', 'slug'] }],
      });
    } catch (error) {
      console.error('Failed to fetch tasks', error);
      throw error;
    }
  }

  async getById(id): Promise<TaskEntity | null> {
    return await this.taskRepository.getById(id);
  }

  async getOne(id: string): Promise<TaskEntity | null> {
    return await this.taskRepository.getOne({
      where: { id },
      relations: [
        {
          name: 'projects',
          select: ['id', 'name', 'description'],
        },
      ],
    });
  }

  async save(dto: TaskCreateDto): Promise<TaskEntity> {
    return this.taskRepository.save(dto);
  }

  async update(id: string, dto: TaskUpdateDto): Promise<boolean> {
    return await this.taskRepository.update({ id }, dto);
  }

  async delete(id: string): Promise<number> {
    return await this.taskRepository.delete(id);
  }
}
