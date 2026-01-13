import { Injectable, BadRequestException } from '@nestjs/common';
import { TaskRepository } from './task.repository';
import { TaskEntity } from '../../db/index';
import { TaskCreateDto } from './dto/task.create.dto';

@Injectable()
export class TaskService {
  constructor(private taskRepository: TaskRepository) {}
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
    const exist = await this.taskRepository.getOne({
      where: { slug: dto.slug },
    });

    if (exist) {
      throw new BadRequestException(
        `Project with slug "${dto.slug}" already exists`,
      );
    }

    return this.taskRepository.save(dto);
  }
}
