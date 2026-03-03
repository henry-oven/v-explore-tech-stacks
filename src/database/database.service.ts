import { INestApplication, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class DatabaseService extends PrismaClient implements OnModuleInit {
    private logger: Logger;

    constructor() {
        super();
        this.logger = new Logger(DatabaseService.name);
    }

    async onModuleInit() {
        await this.$connect();
        this.logger.log('Database connected');
    }

    async enableShutdownHooks(app: INestApplication) {
        process.on('SIGTERM', async () => {
            await app.close();
        });

        process.on('SIGINT', async () => {
            await app.close();
        });
    }

    async close() {
        await this.$disconnect();
    }
    async cleanDatabase() {
        if (process.env.NODE_ENV !== 'test') return;

        await this.$transaction([
            this.user.deleteMany(),
            // this.post.deleteMany(),
            // this.comment.deleteMany(),
        ]);
    }
}
