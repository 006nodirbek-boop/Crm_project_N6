import { Body, Controller, Post } from '@nestjs/common';
import { CreatorsService } from './creators.service';
import { CreateCreatorDto } from './dto/create.creator.dto';

@Controller('creators')
export class CreatorsController {
    constructor(private readonly creatorService : CreatorsService){}
    
    @Post()
    createCreator(@Body() payload : CreateCreatorDto){
        return this.creatorService.createCreator(payload)
    }
}
