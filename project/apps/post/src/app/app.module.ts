import { Module } from '@nestjs/common';
import { PostModule } from './post/post.module';
import { CommentModule } from './comment/comment.module';
import { LikeModule } from './like/like.module';
import { PrismaClientModule } from '@project/models';
import { AppConfigModule } from '@project/config-users';
import { NotifyModule } from './notify/notify.module';
import { PostMailingModule } from './post-mailing/post-mailing.module';
import { ENV_POST_FILE_PATH } from './app.constants';

@Module({
  imports: [
    AppConfigModule.register({ envFilePath: ENV_POST_FILE_PATH }),
    PostMailingModule,
    PostModule,
    CommentModule,
    NotifyModule,
    LikeModule,
    PrismaClientModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
