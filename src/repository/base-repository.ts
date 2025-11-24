import {
  Repository,
  DataSource,
  ObjectLiteral,
  DeepPartial,
  SaveOptions,
  FindOptionsWhere,
} from 'typeorm';

interface RelationOptions<Entity> {
  name: keyof Entity & string;
  select?: (string & keyof any)[];
}

interface GetAllOptions<Entity> {
  fields?: (keyof Entity)[];
  relations?: RelationOptions<Entity>[];
  where?: Partial<Record<keyof Entity, any>>;
}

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

  public async getAll(props: GetAllOptions<Entity> = {}): Promise<Entity[]> {
    const { fields, relations } = props;

    const qb = this.repo.createQueryBuilder('entity');

    // Основные поля
    if (fields && fields.length > 0) {
      qb.select(fields.map((f) => `entity.${String(f)}`));
    } else {
      qb.select('entity');
    }

    if (relations && relations.length > 0) {
      for (const rel of relations) {
        qb.leftJoin(`entity.${rel.name}`, rel.name);

        if (rel.select && rel.select.length > 0) {
          qb.addSelect(rel.select.map((f) => `${rel.name}.${String(f)}`));
        }
      }
    }

    return qb.getMany();
  }

  public async getById(id: string): Promise<Entity | null> {
    const where: FindOptionsWhere<Entity> = {
      id,
    } as unknown as FindOptionsWhere<Entity>;
    return this.repo.findOne({ where });
  }

  public async getOne(
    props: GetAllOptions<Entity> = {},
  ): Promise<Entity | null> {
    const { fields, relations, where } = props;

    const qb = this.repo.createQueryBuilder('entity');

    if (fields?.length) {
      qb.select(fields.map((f) => `entity.${String(f)}`));
    } else {
      qb.select('entity');
    }

    if (relations?.length) {
      for (const rel of relations) {
        qb.leftJoin(`entity.${rel.name}`, rel.name);

        if (rel.select?.length) {
          qb.addSelect(rel.select.map((f) => `${rel.name}.${String(f)}`));
        }
      }
    }

    if (where) {
      Object.entries(where).forEach(([key, value]) => {
        qb.andWhere(`entity.${key} = :${key}`, { [key]: value });
      });
    }

    return qb.getOne();
  }
}
