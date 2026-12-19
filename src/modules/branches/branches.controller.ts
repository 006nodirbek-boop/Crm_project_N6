import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { BranchesService } from './branches.service';
import { CreateBranchDto } from './dto/create.dto';
import { ApiOperation } from '@nestjs/swagger';
import { Roles } from '../../../generated/prisma/enums';
import { RolesGuard } from '@/common/decorators/roles';
import { AuthGuard } from '@/common/guards/auth-guard';
import { RoleGuard } from '@/common/guards/role-guard';

@Controller('branches')
export class BranchesController {
    constructor(private readonly branchService: BranchesService){ }

    @ApiOperation({
        summary:`${Roles.creator},${Roles.admin}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.creator,Roles.admin)
    @Post()
    createBranch(@Body() payload: CreateBranchDto){
        return this.branchService.createBranch(payload)
    }
}
