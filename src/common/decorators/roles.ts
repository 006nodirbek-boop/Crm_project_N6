import { SetMetadata } from "@nestjs/common";
import { Roles } from "../../../generated/prisma/enums";


export const Roleguard = (...roles : Roles[]) => SetMetadata("roles",roles)