import { PartialType } from '@nestjs/mapped-types'; //es la magia que transforma CreateCityDto en opcional para actualizaciones.
import { CreateCityDto } from './create-city.dto';//define los campos obligatorios para crear una ciudad.

export class UpdateCityDto extends PartialType(CreateCityDto) {}
