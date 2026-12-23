import { Body, Controller, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { TeachersService } from './teachers.service';
import { CreateTeacherDto } from './dto/create.teacher.dto';
import { AuthGuard } from '@/common/guards/auth-guard';
import { RoleGuard } from '@/common/guards/role-guard';
import { RolesGuard } from '@/common/decorators/roles';
import { Roles } from '../../../generated/prisma/enums';
import { ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import {FileInterceptor} from "@nestjs/platform-express"
import {diskStorage} from "multer"
import { join } from 'path';

@Controller('teachers')
export class TeachersController {
    constructor(private readonly teacherservice : TeachersService){}

    @ApiOperation({
        summary:`${Roles.admin, Roles.creator}`
    })
    @ApiConsumes("multipart/form-data")
    @ApiBody({
        schema:{
            type:"object",
            properties:{
                fullname:{type : string},
                phone:{type : string},
                email:{type : string},
                password:{type : string},
                role:{type : string},
                birth_date:{type : string},
                fullname:{type : string},
                fullname:{type : string},

            }
        }
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Post()
    @UseInterceptors(FileInterceptor('file',{
        storage:diskStorage({
            destination:join(process.cwd(),"src","uploads"),
            filename:(req,file,cb) =>{
                console.log(file);
                
            }
        })
    }))
    createTeacher(
        @Body() payload : CreateTeacherDto,
        @Req() req : Request,
        @UploadedFile() file:Express.Multer.File
    ){
        // return this.teacherservice.createTeacher(payload,req["user"])
    }
}
