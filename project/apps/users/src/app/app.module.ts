import { Module } from '@nestjs/common';
import { AuthenticationModule } from './authentication/authentication.module';
import { UserModule } from './user/user.module';
import { AppConfigModule, getMongooseOptions, jwtConfig, mongoConfig } from '@project/config-users';
import { MongooseModule } from '@nestjs/mongoose';
import { ENV_USERS_FILE_PATH } from './app.constants';

@Module({
  imports: [
    AppConfigModule.register({envFilePath: ENV_USERS_FILE_PATH, load: [mongoConfig, jwtConfig]}),
    AuthenticationModule,
    UserModule,
    MongooseModule.forRootAsync(getMongooseOptions()),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
