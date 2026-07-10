import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  MinLength,
} from 'class-validator';

export class CreateBookDto {
  @ApiProperty({ example: 'Cien años de soledad' }) // Título
  @IsString()
  @MinLength(1)
  title!: string;

  @ApiProperty({ example: 'Gabriel García Márquez' }) // Autor
  @IsString()
  @MinLength(1)
  author!: string;

  @ApiPropertyOptional({
    example: 'La historia de la familia Buendía en el pueblo de Macondo.',
  }) // Sinopsis
  @IsOptional()
  @IsString()
  synopsis?: string;

  @ApiProperty({ example: 1967 }) // Año de publicación
  @IsInt()
  @Min(0)
  @Max(new Date().getFullYear())
  publishedYear!: number;

  @ApiProperty({ example: 'Realismo mágico' }) // Género
  @IsString()
  @MinLength(1)
  genre!: string;

  @ApiProperty({ example: 'Editorial Sudamericana' }) // Editorial
  @IsString()
  @MinLength(1)
  publisher!: string;
}
