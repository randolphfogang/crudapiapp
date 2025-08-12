import {get, Response, RestBindings} from '@loopback/rest';
import {inject} from '@loopback/core';
export class HtmlController {
  @get('/auth/login')
  async loginPage(@inject(RestBindings.Http.RESPONSE) response: Response) {
    response.redirect('/auth/login.html');
    return response;
  }
}

