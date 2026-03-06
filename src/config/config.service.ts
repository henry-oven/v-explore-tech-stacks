import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { configKeys } from './constants';

@Injectable()
export class AppConfigService {
    constructor(
        // private readonly env: { [k: string]: string | undefined },
        private readonly configService: ConfigService,
    ) { }

    private getValue(key: string, throwOnMissing = true): string {
        const value = this.configService.get(configKeys[key]);
        if (!value && throwOnMissing) {
            throw new Error(`Config error = missing env.${key}`);
        }

        return value;
    }

    public get port(): number {
        return this.configService.get(configKeys.HTTP_SERVER_PORT) || 3001;
    }

    public ensureValues(keys: string[]) {
        keys.forEach((k) => this.getValue(k, true));
    }

    public isProduction() {
        const mode = this.getValue(configKeys.MODE, false);
        return mode != 'DEV';
    }

    //   public getJwtConfig(): JWT_CONFIG {
    //     const secret = this.getValue(configKeys.JWT_SECRET);
    //     const expiresIn =
    //       this.getValue(configKeys.JWT_EXPIRATION_TIME, false) || '60s';
    //     // console.log(`JWT Config - Secret: ${secret}, Expires In: ${expiresIn}`);
    //     return {
    //       secret: `${secret}`,
    //       signOptions: {
    //         expiresIn: `${expiresIn}s`,
    //       },
    //     };
    //   }

    //   public getCorsConfig() {
    //     const isProd = this.isProduction();

    //     return {
    //       origin: isProd ? this.getClientUrl() : ['http://localhost:3000'],
    //       methods: 'GET,HEAD,POST,PUT,DELETE,PATCH,OPTIONS',
    //       credentials: true,
    //     };
    //   }
    public getRedisConfig() {
        return {
            host: this.getValue(configKeys.REDIS_HOST, false) || 'localhost',
            port: parseInt(this.getValue(configKeys.REDIS_PORT, false) || '6379', 10),
            username: this.getValue(configKeys.REDIS_USERNAME, false) || 'default',
            password: this.getValue(configKeys.REDIS_PASSWORD, false) || '',
        }
    }
}
