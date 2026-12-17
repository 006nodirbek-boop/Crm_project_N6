import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateCenterDto } from '../centers/dto/create.center.dto';

@Injectable()
export class CreatorsService {
    constructor(private prisma : PrismaService){}

    async createCreator(payload : CreateCenterDto){
        
    }
}
