import { Module } from '@nestjs/common';
import { HttpModule} from '@nestjs/axios'
import { HTTP_CLIENT_MAX_REDIRECTS, HTTP_CLIENT_TIMEOUT } from './app.config';
import { UsersController } from './users.controller';
import { CheckAuthGuard } from './guards/check-auth.guard';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { AppConfigModule, getJWTOptions, jwtConfig } from '@project/config-users';
import { JwtAccessStrategy } from './strategies/jwt-access.strategy';
import { PostController } from './post.controller';
import { CommentsController } from './comments.controller';
import { LikesController } from './likes.controller';
import { AdminController } from './admin.controller';
import { ENV_FILE_PATH } from './app.constants';

@Module({
  imports: 
  [
    AppConfigModule.register({ envFilePath: ENV_FILE_PATH, load: [jwtConfig] }),
    JwtModule.registerAsync({ inject: [ConfigService],useFactory: getJWTOptions }),
    HttpModule.register({
      timeout: HTTP_CLIENT_TIMEOUT,
      maxRedirects: HTTP_CLIENT_MAX_REDIRECTS
    }),
  ],
  controllers: [UsersController, PostController, CommentsController, LikesController, AdminController],
  providers: [JwtAccessStrategy, CheckAuthGuard],
})
export class AppModule {}
