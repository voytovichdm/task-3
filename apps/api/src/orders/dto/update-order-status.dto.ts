import { IsEnum } from "class-validator";
import { DeliveryStatus } from "@prisma/client";

export class UpdateOrderStatusDto {
  @IsEnum(DeliveryStatus)
  deliveryStatus: DeliveryStatus;
}
