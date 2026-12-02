import { ConfigFactory } from "@nestjs/config";

export interface AppConfigOptions {
    envFilePath: string,
    load?: ConfigFactory[];
}