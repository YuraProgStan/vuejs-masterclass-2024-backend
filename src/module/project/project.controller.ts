import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ProjectService } from './project.service';
import { ProjectEntity } from '../../db/index';
import { ProjectCreateDto } from './dto/project.create.dto';
import { Public } from '@common/index';

@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Public()
  @Get()
  async getAll(): Promise<ProjectEntity[]> {
    return this.projectService.getAll();
  }

  @Public()
  @Get(':slug')
  async getBySlug(@Param('slug') slug: string): Promise<ProjectEntity | null> {
    return this.projectService.getOne(slug);
  }

  @Public()
  @Post()
  async create(@Body() dto: ProjectCreateDto): Promise<ProjectEntity | null> {
    return this.projectService.save(dto);
  }
}
