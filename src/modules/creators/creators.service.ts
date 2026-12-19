import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateCreatorDto } from './dto/create.creator.dto';
import { RedisService } from '@/common/redis/redis.service';
import argon from "argon2"

@Injectable()
export class CreatorsService {
    constructor(
        private prisma : PrismaService,
        private redisService : RedisService
    ){}

    async getAllCreators(){
        let creators = await this.prisma.creator.findMany({
            select:{
                id:true,
                fullname:true,
                phone:true,
                email:true,
                status:true,
                created_at:true
            },
            orderBy:{
                created_at:"desc"
            }
        })

        return{
            success : true,
            data : creators
        }
    }

    async createCreator(payload : CreateCreatorDto){
        let existOtp = await this.redisService.get(payload.email)

        if (existOtp === null || existOtp !== String(payload.otp)) {
            throw new BadRequestException("Otp code wrong");
        }

        const hashPassword = await argon.hash(payload.password)

        await this.prisma.creator.create({
            data:{
                fullname:payload.fullname,
                phone:payload.phone,
                email:payload.email,
                password: hashPassword,
                center_id:payload.center_id
            }
        })

        this.redisService.del(payload.email)
        return{
            success:true,
            message:"User created"
        }
        
    }
}
