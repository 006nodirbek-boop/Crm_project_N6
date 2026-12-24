import { PrismaService } from '@/core/database/prisma.service';
import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create.dto';
import { Roles, Status } from '../../../generated/prisma/enums';
import { UpdateCourseDto } from './dto/update.dto';

@Injectable()
export class CoursesService {
    constructor(private prisma : PrismaService){}

    // private async checkBranch (user : {branch_id:number,center_id : number, role : Roles},branch_id : number){
    //     let existBranch = await this.prisma.branch.findFirst({
    //         where:{
    //             id : branch_id
    //         }
    //     })

    //     if (!existBranch) {
    //         throw new NotFoundException("Branch not found with this branchId")
    //     }

    //     if(user.role == Roles.admin && user.branch_id != branch_id){
    //         throw new ForbiddenException("You have'nt permission to this branch")
    //     }

    //     if (user.role == Roles.creator) {
    //         let existBranches = await this.prisma.branch.findMany({
    //             where:{
    //                 center_id : user.center_id
    //             },
    //             select:{
    //                 id : true
    //             }
    //         })

    //         let branchIds = existBranches.map(branch => branch.id)

    //         if (!branchIds.includes(branch_id)) {
    //             throw new ForbiddenException("You can not create course to this branch")
    //         }
    //     }

    // }

    async getAllCourses(user: {
        branch_id: number;
        center_id: number;
        role: Roles;
    }) {
        const courses = await this.prisma.course.findMany({
            where: {
                branch_id: user.branch_id,
            },
        });

        return {
            success: true,
            data: courses,
        };
    }

    private async checkBranch(user: { branch_id: number;center_id: number;role: Roles;},branch_id: number,) {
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

    async getCourses(branchId: number, user: { branch_id: number; center_id: number; role: Roles;}){
        await this.checkBranch(user, branchId);

        const courses = await this.prisma.course.findMany({
            where: {
                branch_id: branchId,
                status: Status.active
            }
        });

        return {
            success: true,
            data: courses
        };
    } 

    async createCourse(payload : CreateCourseDto, user : { branch_id : number, center_id : number, role : Roles}){

        await this.checkBranch(user,payload.branch_id)

        let existCourse = await this.prisma.course.findFirst({
            where:{
                name: payload.name,
                branch_id: payload.branch_id
            }
        })

        if (existCourse) {
            throw new ConflictException("This course already exist this branch")
        }

        await this.prisma.course.create({
            data: {
                name: payload.name,
                branch_id: payload.branch_id,
                duration_hours: payload.duration_hours,
                duration_month: payload.duration_month,
                price: payload.price,
                description: payload.description
            }
        })
        return{
            success : true,
            message: "Course created successfully",
        }
    }

    async updateCourse(
        id: number,
        payload: UpdateCourseDto,
        user: {
            branch_id: number;
            center_id: number;
            role: Roles;
        },
    ) {
        const course = await this.prisma.course.findFirst({
            where: {
                id,
                status: Status.active,
            },
        });

        if (!course) {
            throw new NotFoundException('Course not found');
        }

        await this.checkBranch(user, course.branch_id);

        const branchId = payload.branch_id ?? course.branch_id;
        const courseName = payload.name ?? course.name;

        await this.checkBranch(user, branchId);

        const existCourse = await this.prisma.course.findFirst({
            where: {
                name: courseName,
                branch_id: branchId,
                id: {
                    not: id,
                },
            },
        });

        if (existCourse) {
            throw new ConflictException(
                'This course already exists in this branch',
            );
        }

        const updatedCourse = await this.prisma.course.update({
            where: {
                id,
            },
            data: {
                ...payload,
            },
        });

        return {
            success: true,
            message: 'Course updated successfully',
            data: updatedCourse,
        };
    }



    async deleteCourse(id: number,user: { branch_id: number; center_id: number; role: Roles;},) {
        const course = await this.prisma.course.findFirst({
            where: {
                id,
                status: Status.active,
            },
        });

        if (!course) {
            throw new NotFoundException('Course not found');
        }

        await this.checkBranch(user, course.branch_id);

        const deletedCourse = await this.prisma.course.update({
            where: {
                id,
            },
            data: {
                status: Status.inactive,
            },
        });

        return {
            success: true,
            message: 'Course deleted successfully',
            data: deletedCourse,
        };
    }


}
