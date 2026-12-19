import { DocumentBuilder } from "@nestjs/swagger"

export const config = new DocumentBuilder()
    .setTitle('Crm n6')
    .addBearerAuth()
    .build();