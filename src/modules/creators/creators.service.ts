import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateCreatorDto } from './dto/create.creator.dto';

@Injectable()
export class CreatorsService {
    constructor(private prisma : PrismaService){}

    async createCreator(payload : CreateCreatorDto){

    }
}
