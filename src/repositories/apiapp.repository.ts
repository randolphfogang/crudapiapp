import {inject} from '@loopback/core';
import {DefaultCrudRepository, repository} from '@loopback/repository';
import {PostgresDataSource} from '../datasources';
import {Apiapp, ApiappRelations} from '../models';
export class ApiappRepository extends DefaultCrudRepository<
  Apiapp,
  typeof Apiapp.prototype.id,
  ApiappRelations
> {
  constructor(
    @inject('datasources.postgres') dataSource: PostgresDataSource,
  ) {
    super(Apiapp, dataSource);
  }
}
