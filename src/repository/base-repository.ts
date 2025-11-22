import {
  Repository,
  DataSource,
  ObjectLiteral,
  DeepPartial,
  SaveOptions,
  FindOptionsWhere,
} from 'typeorm';

export class BaseRepository<Entity extends ObjectLiteral> {
  protected repo: Repository<Entity>;

  constructor(entity: { new (): Entity }, dataSource: DataSource) {
    this.repo = dataSource.getRepository(entity);
  }

  public async save(
    data: DeepPartial<Entity>,
    options?: SaveOptions,
  ): Promise<Entity> {
    const entity = this.repo.create(data);
    return this.repo.save(entity, options);
  }

  public async getAll(): Promise<Entity[]> {
    return this.repo.find();
  }

  public async getById(id: number): Promise<Entity | null> {
    const where: FindOptionsWhere<Entity> = {
      id,
    } as unknown as FindOptionsWhere<Entity>;
    return this.repo.findOne({ where });
  }

  public async getOne(where: FindOptionsWhere<Entity>): Promise<Entity | null> {
    return this.repo.findOne({ where });
  }
}
