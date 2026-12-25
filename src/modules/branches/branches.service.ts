import { PrismaService } from '@/core/database/prisma.service';
import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBranchDto } from './dto/create.dto';
import { Roles } from '../../../generated/prisma/enums';
import { UpdateBranchDto } from './dto/update.dto';

@Injectable()
export class BranchesService {
    constructor (private prisma : PrismaService){}

    async getMyBranches(user : { center_id : number}){
        let branches = await this.prisma.branch.findMany({
            where:{
                center_id : user.center_id,
                status : "active"
            }
        })

        return{
            success : true,
            data : branches
        }
    }


    async getBranchById(id: number,user: { center_id: number },) {
        const branch = await this.prisma.branch.findFirst({
            where: {
                id,
                center_id: user.center_id,
                status: 'active',
            },
        });

        if (!branch) {
            throw new NotFoundException('Branch not found');
        }

        return {
            success: true,
            data: branch,
        };
    }
    
    
    async createBranch(payload : CreateBranchDto, user:{center_id : number}){
        let existBranch = await this.prisma.branch.findFirst({
            where:{
                OR:[
                    {phone:payload.phone},
                    {name:payload.name}
                ]
            }
        })
        if (existBranch) {
            throw new ConflictException("Branch already exists")
        }

        await this.prisma.branch.create({
            data:{
                name:payload.name,
                phone:payload.phone,
                addres:payload.addres,
                center_id: user.center_id
            }
        })

        return{
            success:true,
            message:"Branch created!"
        }
    }


    async updateBranch(
        id: number,
        payload: UpdateBranchDto,
        user: { center_id: number },
        ) {
        const branch = await this.prisma.branch.findFirst({
            where: {
                id,
                center_id: user.center_id,
            },
        });

        if (!branch) {
            throw new NotFoundException('Branch not found');
        }

        if (payload.name) {
            const branchWithName = await this.prisma.branch.findFirst({
                where: {
                    name: payload.name,
                    id: { not: id },
                },
            });

            if (branchWithName) {
                throw new ConflictException('Branch name already exists');
            }
        }

        if (payload.phone) {
            const branchWithPhone = await this.prisma.branch.findFirst({
                where: {
                    phone: payload.phone,
                    id: { not: id },
                },
            });
    
            if (branchWithPhone) {
                throw new ConflictException('Branch phone already exists');
            }
        }

        const updatedBranch = await this.prisma.branch.update({
            where: { id },
            data: payload,
        });

        return {
            success: true,
            message: 'Branch updated successfully',
            data: updatedBranch,
        };
    }



    async deleteBranch(
        id: number,
        user: { center_id: number },
    ) {
        const branch = await this.prisma.branch.findFirst({
            where: {
                id,
                center_id: user.center_id,
                status: 'active',
            },
        });

        if (!branch) {
            throw new NotFoundException('Branch not found');
        }

        const deletedBranch = await this.prisma.branch.update({
            where: {
                id,
            },
            data: {
                status: 'inactive',
            },
        });

        return {
            success: true,
            message: 'Branch deleted successfully',
            data: deletedBranch,
        };
    }


}
