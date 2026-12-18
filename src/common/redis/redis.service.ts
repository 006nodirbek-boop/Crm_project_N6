// import { Injectable, OnModuleInit } from "@nestjs/common";
// import {Redis} from "ioredis"

// @Injectable()
// export class RedisService implements OnModuleInit{
//     private client 
//     OnModuleInit(){
//         this.client = new Redis({
//             host:"localhost"
//         })
//     }

//     async set(key : string,value : number){
//         await this.client.set(key,value,"EX",120)
//     }

//     async get(key : string){
//         return await this.client.get(key)
//     }

//     async del(key : string){
//         await this.client.del(key)
//     }
// }


import { Injectable, OnModuleInit, OnModuleDestroy } from "@nestjs/common";
import Redis from "ioredis";

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
    private client!: Redis;

    onModuleInit(): void {
        this.client = new Redis({
            host: "localhost",
            port: 6379,
        });
    }

    async onModuleDestroy(): Promise<void> {
        await this.client.quit();
    }

    async set(key: string, value: number): Promise<void> {
        await this.client.set(key, value, "EX", 120);
    }

    async get(key: string): Promise<string | null> {
        return await this.client.get(key);
    }

    async del(key: string): Promise<void> {
        await this.client.del(key);
    }
}
