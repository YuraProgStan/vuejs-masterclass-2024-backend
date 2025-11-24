import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ProjectService } from './project.service';
import { ProjectEntity } from '../../db/index';
import { ProjectCreateDto } from './dto/project.create.dto';

@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Get()
  async getAll(): Promise<ProjectEntity[]> {
    return this.projectService.getAll();
  }

  @Get(':slug')
  async getBySlug(@Param('slug') slug: string): Promise<ProjectEntity | null> {
    console.log('getBySlug')
    return this.projectService.getOne(slug);
  }

  @Post()
  async create(@Body() dto: ProjectCreateDto): Promise<ProjectEntity | null> {
    return this.projectService.save(dto);
  }
}
