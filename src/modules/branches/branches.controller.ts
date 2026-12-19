import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { BranchesService } from './branches.service';
import { CreateBranchDto } from './dto/create.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from '../../../generated/prisma/enums';
import { RolesGuard } from '@/common/decorators/roles';
import { AuthGuard } from '@/common/guards/auth-guard';
import { RoleGuard } from '@/common/guards/role-guard';
import type { Request } from 'express';

@ApiBearerAuth()
@Controller('branches')
export class BranchesController {
    constructor(private readonly branchService: BranchesService){ }

    @ApiOperation({
        summary:`${Roles.creator},${Roles.admin}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.creator,Roles.admin)
    @Get("my")
    getMyBranches(
    @Req() req: Request & { user: { center_id: number } }
    ) {
        return this.branchService.getMyBranches(req.user);
    }

    @ApiOperation({
        summary:`${Roles.creator},${Roles.admin}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.creator,Roles.admin)
    @Post()
    createBranch(
    @Body() payload: CreateBranchDto,
    @Req() req: Request & { user: { center_id: number } }
    ){
        return this.branchService.createBranch(payload, req.user);
    }
}
