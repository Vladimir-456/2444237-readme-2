import { DynamicModule, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppConfigOptions } from './config.types';
import applicationConfig from './app.config';

@Module({})
export class AppConfigModule {
  static register ({envFilePath, load = [] } : AppConfigOptions) : DynamicModule {
    return {
      module: AppConfigModule,
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          cache: true,
          load: [applicationConfig, ...load],
          envFilePath,
        }),
      ]
    }
  }
}
