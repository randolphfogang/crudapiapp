import {
  Count,
  CountSchema,
  Filter,
  FilterExcludingWhere,
  repository,
  Where,
} from '@loopback/repository';
import {
  del,
  get,
  getModelSchemaRef,
  param,
  patch,
  post,
  put,
  requestBody,
  response,
} from '@loopback/rest';
import {Apiapp} from '../models';
import {ApiappRepository} from '../repositories';

export class ApiController {
  constructor(
    @repository(ApiappRepository)
    public apiappRepository: ApiappRepository,
  ) { }

  @post('/apiapps')
  @response(200, {
    description: 'Apiapp model instance',
    content: {'application/json': {schema: getModelSchemaRef(Apiapp)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Apiapp, {
            title: 'NewApiapp',
            // exclude: ['id'],
          }),
        },
      },
    })
    apiapp: Apiapp,
  ): Promise<Apiapp> {
    return this.apiappRepository.create(apiapp);
  }

  @get('/apiapps/count')
  @response(200, {
    description: 'Apiapp model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(Apiapp) where?: Where<Apiapp>,
  ): Promise<Count> {
    return this.apiappRepository.count(where);
  }

  @get('/apiapps')
  @response(200, {
    description: 'Array of Apiapp model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Apiapp, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Apiapp) filter?: Filter<Apiapp>,
  ): Promise<Apiapp[]> {
    return this.apiappRepository.find(filter);
  }

  @patch('/apiapps')
  @response(200, {
    description: 'Apiapp PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Apiapp, {partial: true}),
        },
      },
    })
    apiapp: Apiapp,
    @param.where(Apiapp) where?: Where<Apiapp>,
  ): Promise<Count> {
    return this.apiappRepository.updateAll(apiapp, where);
  }

  @get('/apiapps/{id}')
  @response(200, {
    description: 'Apiapp model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Apiapp, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(Apiapp, {exclude: 'where'}) filter?: FilterExcludingWhere<Apiapp>
  ): Promise<Apiapp> {
    return this.apiappRepository.findById(id, filter);
  }

  @patch('/apiapps/{id}')
  @response(204, {
    description: 'Apiapp PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Apiapp, {partial: true}),
        },
      },
    })
    apiapp: Apiapp,
  ): Promise<void> {
    await this.apiappRepository.updateById(id, apiapp);
  }

  @put('/apiapps/{id}')
  @response(204, {
    description: 'Apiapp PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() apiapp: Apiapp,
  ): Promise<void> {
    await this.apiappRepository.replaceById(id, apiapp);
  }

  @del('/apiapps/{id}')
  @response(204, {
    description: 'Apiapp DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.apiappRepository.deleteById(id);
  }
}
