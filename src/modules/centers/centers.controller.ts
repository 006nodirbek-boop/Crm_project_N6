import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CentersService } from './centers.service';
import { CreateCenterDto } from './dto/create.center.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '@/common/guards/auth-guard';
import { Roles } from '../../../generated/prisma/enums';
import { RoleGuard } from '@/common/guards/role-guard';
import { RolesGuard } from '@/common/decorators/roles';

@ApiBearerAuth()
@Controller('centers')
export class CentersController {
    constructor(private readonly centerService : CentersService){}

    @ApiOperation({
        summary:`${Roles.superadmin}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Get("all")
    getAllCenter(){
        return this.centerService.getAllCenters()
    }

    @ApiOperation({
        summary:`${Roles.superadmin}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Post()
    createCenter(@Body() payload : CreateCenterDto){
        return this.centerService.createCenter(payload)
    }


    
}
