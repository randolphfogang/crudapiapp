// import * as nodemailer from 'nodemailer';
import {BootMixin} from '@loopback/boot';
import {LoggingBindings, LoggingComponent} from '@loopback/logging';
import {AuthService} from './service/auth.service';
import {JWTService} from './service/jwt.service';
// import {TokenServiceBindings} from '@loopback/authentication';
//  import {swaggerAuth} from './middlewares/swagger-auth.middleware';
import {ApplicationConfig} from '@loopback/core';
import {RepositoryMixin} from '@loopback/repository';
import {RestApplication} from '@loopback/rest';
import { UserService } from '@loopback/authentication';
import {
  JWTAuthenticationComponent,
  UserServiceBindings,
} from '@loopback/authentication-jwt';
import {
  RestExplorerBindings,
  RestExplorerComponent,
} from '@loopback/rest-explorer';
import {ServiceMixin} from '@loopback/service-proxy';
import path from 'path';
import {MySequence} from './sequence';
import {AuthenticationComponent} from '@loopback/authentication'
import {PostgresDataSource} from './datasources';
// import {EmailService} from './service/email.service';
export {ApplicationConfig};
export class CrudapiappApplication extends BootMixin(
  ServiceMixin(RepositoryMixin(RestApplication)),
) {
  constructor(options: ApplicationConfig = {}) {
    super(options);

    // enregistre ton middleware swaggerAuth
    //  this.middleware(swaggerAuth);
 this.static('/', path.join(__dirname, '../public'));

    // Quand on accède à "/", afficher login.html
    this.redirect('/', '/login.html');

//  this.bind('services.EmailService').toClass(EmailService);

this.component(RestExplorerComponent);
    // Set up the custom authentication component
    // this.service(JWTService);
    this.bind('services.JWTService').toClass(JWTService);

    this.component(AuthenticationComponent);

     this.bind('services.AuthService').toClass(AuthService);

    // this.bind(TokenServiceBindings.TOKEN_SERVICE).toClass(JWTService);

    // Set up the custom sequence
    this.sequence(MySequence);
    this.component(JWTAuthenticationComponent)
    this.dataSource(PostgresDataSource, UserServiceBindings.DATASOURCE_NAME);

    // Set up default home page


    // Customize @loopback/rest-explorer configuration here
    this.configure(RestExplorerBindings.COMPONENT).to({
      path: '/explorer',
    });
    // Set up the custom controller

    this.projectRoot = __dirname;

    // Customize @loopback/boot Booter Conventions here
    this.bootOptions = {
      controllers: {
        // Customize ControllerBooter Conventions here
        dirs: ['controllers'],
        extensions: ['.controller.js'],
        nested: true,
      },
    };
    this.configure(LoggingBindings.COMPONENT).to({
  enableFluent: false,           // optionnel, désactive Fluentd par défaut
  enableHttpAccessLog: true,     // active le logging des requêtes HTTP
});
this.component(LoggingComponent);
  }
//   private setupBindings(): void {
//   this.bind('services.JWTService').toClass(JWTService);
// }
}

