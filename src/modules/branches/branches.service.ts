import { PrismaService } from '@/core/database/prisma.service';
import { Injectable } from '@nestjs/common';
import { CreateBranchDto } from './dto/create.dto';

@Injectable()
export class BranchesService {
    constructor (private prisma : PrismaService){}

    async createBranch(payload : CreateBranchDto){

    }
}
