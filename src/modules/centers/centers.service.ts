import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCenterDto } from './dto/create.center.dto';
import { PrismaService } from '../../core/database/prisma.service';
import { UpdateCenterDto } from './dto/update.center.dto';

@Injectable()
export class CentersService {
    constructor(private prisma : PrismaService){}

    async getAllCenters(){
        let centers = await this.prisma.center.findMany()

        return{
            success : true,
            data : centers
        }
    }

    async getCenterById(id: number) {
        const center = await this.prisma.center.findFirst({
            where: {
                id,
                status: 'active'
            }
        });

        if (!center) {
            throw new NotFoundException('Center not found');
        }

        return {
            success: true,
            data: center
        };
    }

    async createCenter(payload : CreateCenterDto){
        let existCenter = await this.prisma.center.findFirst({
            where:{
                name:payload.name
            }
        })

        if (existCenter) {
            throw new ConflictException("Center name already exist")
        }

        await this.prisma.center.create({
            data:payload
        })

        return{
            success: true,
            message:"Center created"
        }
    }


    async updateCenter(id: number,payload: UpdateCenterDto,) {
        const center = await this.prisma.center.findFirst({
            where: {
                id,
                status: 'active',
            },
        });

        if (!center) {
            throw new NotFoundException('Center not found');
        }

        if (payload.name) {
            const existCenter = await this.prisma.center.findFirst({
                where: {
                    name: payload.name,
                    id: {
                        not: id,
                    },
                },
            });

            if (existCenter) {
                throw new ConflictException(
                    'Center name already exists',
                );
            }
        }

        const updatedCenter = await this.prisma.center.update({
            where: {
                id,
            },
            data: payload,
        });

        return {
            success: true,
            message: 'Center updated successfully',
            data: updatedCenter,
        };
    }

    async deleteCenter(id: number) {
        const center = await this.prisma.center.findFirst({
            where: {
                id,
                status: 'active'
            }
        });

        if (!center) {
            throw new NotFoundException('Center not found');
        }
    
        await this.prisma.center.update({
            where: {
                id
            },
            data: {
                status: 'inactive'
            }
        });

        return {
            success: true,
            message: 'Center deleted successfully!'
        };
    }

}
