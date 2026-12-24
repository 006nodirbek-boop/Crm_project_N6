import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateCreatorDto } from './dto/create.creator.dto';
import { RedisService } from '@/common/redis/redis.service';
import argon from "argon2"
import { Roles } from '../../../generated/prisma/enums';
import { UpdateCreatorDto } from './dto/update.creator.dto';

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

    async getCreatorById(id: number) {
        const creator = await this.prisma.creator.findUnique({
            where: {
                id
            },
            omit: {
                password: true
            }
        });

        if (!creator) {
            throw new NotFoundException('Creator not found');
        }

        return {
            success: true,
            data: creator
        };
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

    async updateCreator(id: number, payload: UpdateCreatorDto) {
        const creator = await this.prisma.creator.findUnique({
            where: {
                id
            }
        });

        if (!creator) {
            throw new NotFoundException('Creator not found');
        }

        const updatedCreator = await this.prisma.creator.update({
            where: {
                id
            },
            data: {
                ...payload,
                ...(payload.password && {
                    password: await argon.hash(payload.password)
                })
            },
            omit: {
                password: true
            }
        });

        return {
            success: true,
            message: 'Creator updated successfully!',
            data: updatedCreator
        };
    }

    async deleteCreator(id: number) {
        const creator = await this.prisma.creator.findUnique({
            where: {
                id
            }
        });

        if (!creator) {
            throw new NotFoundException('Creator not found');
        }

        await this.prisma.creator.delete({
            where: {
                id
            }
        });

        return {
            success: true,
            message: 'Creator deleted successfully!'
        };
    }
}
