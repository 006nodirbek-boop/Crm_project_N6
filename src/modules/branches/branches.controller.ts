import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { BranchesService } from './branches.service';
import { CreateBranchDto } from './dto/create.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from '../../../generated/prisma/enums';
import { RolesGuard } from '@/common/decorators/roles';
import { AuthGuard } from '@/common/guards/auth-guard';
import { RoleGuard } from '@/common/guards/role-guard';
import type { Request } from 'express';
import { UpdateBranchDto } from './dto/update.dto';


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
        summary: `${Roles.creator},${Roles.admin}`,
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Get(':id')
    getBranchById(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: Request & { user: { center_id: number } },
    ) {
        return this.branchService.getBranchById(id, req.user);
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



    @ApiOperation({
        summary: `${Roles.creator},${Roles.admin}`,
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Patch(':id')
    updateBranch(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: UpdateBranchDto,
        @Req() req: Request & { user: { center_id: number } },
    ) {
        return this.branchService.updateBranch(id, payload, req.user);
    }



    @ApiOperation({
        summary: `${Roles.creator},${Roles.admin}`,
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Delete(':id')
    deleteBranch(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: Request & { user: { center_id: number } },
    ) {
        return this.branchService.deleteBranch(id, req.user);
    }
    

}
