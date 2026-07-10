"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const redis_service_1 = require("../redis/redis.service");
const LIST_CACHE_KEY = 'tasks:list';
let TasksService = class TasksService {
    prisma;
    redis;
    constructor(prisma, redis) {
        this.prisma = prisma;
        this.redis = redis;
    }
    async create(dto) {
        const task = await this.prisma.task.create({ data: dto });
        await this.redis.del(LIST_CACHE_KEY);
        return task;
    }
    async findAll() {
        const cached = await this.redis.get(LIST_CACHE_KEY);
        if (cached)
            return cached;
        const tasks = await this.prisma.task.findMany({
            orderBy: { createdAt: 'desc' },
        });
        await this.redis.set(LIST_CACHE_KEY, tasks, 30);
        return tasks;
    }
    async findOne(id) {
        const task = await this.prisma.task.findUnique({ where: { id } });
        if (!task)
            throw new common_1.NotFoundException(`Task ${id} no existe`);
        return task;
    }
    async update(id, dto) {
        await this.findOne(id);
        const task = await this.prisma.task.update({ where: { id }, data: dto });
        await this.redis.del(LIST_CACHE_KEY);
        return task;
    }
    async remove(id) {
        await this.findOne(id);
        await this.prisma.task.delete({ where: { id } });
        await this.redis.del(LIST_CACHE_KEY);
        return { deleted: true };
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_service_1.RedisService])
], TasksService);
//# sourceMappingURL=tasks.service.js.map