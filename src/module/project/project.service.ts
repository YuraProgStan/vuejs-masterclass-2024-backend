import { Injectable, BadRequestException } from '@nestjs/common';
import { ProjectRepository } from './project.repository';
import { ProjectCreateDto } from './dto/project.create.dto';
import { ProjectEntity } from '@db/index';
import { ProjectUpdateDto } from './dto/project.update.dto';

@Injectable()
export class ProjectService {
  constructor(private projectRepository: ProjectRepository) { }
  async getAll(): Promise<ProjectEntity[]> {
    try {
      return await this.projectRepository.getAll({
        relations: [
          { name: 'tasks', select: ['id', 'name', 'status', 'dueDate'] },
        ],
      });
    } catch (error) {
      console.error('Failed to fetch carrier', error);
      throw error;
    }
  }

  async getById(id: string): Promise<ProjectEntity | null> {
    return await this.projectRepository.getById(id);
  }

  async getOne(slug: string): Promise<ProjectEntity | null> {
    return await this.projectRepository.getOne({
      where: { slug },
      relations: [
        {
          name: 'tasks',
          select: ['id', 'name', 'description', 'dueDate'],
        },
      ],
    });
  }

  async save(dto: ProjectCreateDto): Promise<ProjectEntity> {
    const exist = await this.projectRepository.getOne({
      where: { slug: dto.slug },
    });

    if (exist) {
      throw new BadRequestException(
        `Project with slug "${dto.slug}" already exists`,
      );
    }

    return this.projectRepository.save(dto);
  }

  async update(id: string, dto: ProjectUpdateDto): Promise<boolean> {
    return await this.projectRepository.update({ id }, dto);
  }
}
