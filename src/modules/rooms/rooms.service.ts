import { PrismaService } from '@/core/database/prisma.service';
import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateRoomDto, UpdateRoomDto } from './dto/dto';
import { Roles, Status } from '../../../generated/prisma/enums';

@Injectable()
export class RoomsService {
    constructor(private prisma : PrismaService){ }

    
    private async checkBranch(user: {branch_id: number;center_id: number;role: Roles;},branch_id: number,) {
        const existBranch = await this.prisma.branch.findFirst({
            where: {
                id: branch_id,
            },
        });

        if (!existBranch) {
            throw new NotFoundException(
                'Branch not found with this branchId',
            );
        }

        if (
            user.role === Roles.admin &&
            user.branch_id !== branch_id
        ) {
            throw new ForbiddenException(
                'You do not have permission to access this branch',
            );
        }

        if (
            user.role === Roles.creator &&
            existBranch.center_id !== user.center_id
        ) {
            throw new ForbiddenException(
                'You do not have permission to access this branch',
            );
        }
    }

    async getAllRooms(user: {
        branch_id: number;
        center_id: number;
        role: Roles;
    }) {
        const rooms = await this.prisma.room.findMany({
            where: {
                branch_id: user.branch_id
            }
        });

        return {
            success: true,
            data: rooms
        };
    }

    async getRooms(branchId:number, user:{
        branch_id: number;
        center_id: number;
        role: Roles;
    }){
        await this.checkBranch(user, branchId)

        let rooms = await this.prisma.room.findMany({
            where:{
                branch_id:branchId,
                status:Status.active
            },select:{
                id:true,
                name:true,
                capacity:true
            }
        })

        return{
            success: true,
            data:rooms
        }
    }


    async createRoom(payload : CreateRoomDto, user: { branch_id: number, center_id: number, role: Roles}){
        let existBranch = await this.prisma.branch.findFirst({
            where:{
                id:payload.branch_id
            }
        })

        if (!existBranch) {
            throw new NotFoundException("Branch not found with this branch_id")
        }

        await this.checkBranch(user, payload.branch_id)

        let existRoom = await this.prisma.room.findFirst({
            where:{
                name:payload.name,
                branch_id:payload.branch_id
            }
        })

        if (existRoom) {
            throw new ForbiddenException("Room already exist with this name")
        }

        await this.prisma.room.create({
            data:{
                name:payload.name,
                branch_id:payload.branch_id,
                capacity:payload.capacity
            }
        })

        return{
            success: true,
            message: "Room created successfully"
        }
    }

    async updateRoom( id: number,payload: UpdateRoomDto,user: { branch_id: number; center_id: number; role: Roles;},) {
        const room = await this.prisma.room.findFirst({
            where: {
                id,
                status: Status.active,
            },
        });

        if (!room) {
            throw new NotFoundException('Room not found');
        }

        await this.checkBranch(user, room.branch_id);

        const branchId = payload.branch_id ?? room.branch_id;
        const roomName = payload.name ?? room.name;

        await this.checkBranch(user, branchId);

        const existRoom = await this.prisma.room.findFirst({
            where: {
                name: roomName,
                branch_id: branchId,
                id: {
                    not: id,
                },
            },
        });

        if (existRoom) {
            throw new ConflictException(
                'Room already exists with this name',
            );
        }

        const updatedRoom = await this.prisma.room.update({
            where: {
                id,
            },
            data: {
                ...payload,
            },
        });

        return {
            success: true,
            message: 'Room updated successfully',
            data: updatedRoom,
        };
    }



    async deleteRoom(id: number, user: { branch_id: number; center_id: number; role: Roles;},) {
        const room = await this.prisma.room.findFirst({
            where: {
                id,
                status: Status.active,
            },
        });

        if (!room) {
            throw new NotFoundException('Room not found');
        }

        await this.checkBranch(user, room.branch_id);

        const deletedRoom = await this.prisma.room.update({
            where: {
                id,
            },
            data: {
                status: Status.inactive,
            },
        });

        return {
            success: true,
            message: 'Room deleted successfully',
            data: deletedRoom,
        };
    }


}
