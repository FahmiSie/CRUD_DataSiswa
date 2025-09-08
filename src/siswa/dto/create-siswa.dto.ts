import { IsString, IsNumber, IsNotEmpty, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSiswaDto {
  @ApiProperty({
    description: 'NISN siswa',
    example: '1234567890',
  })
  @IsString()
  @IsNotEmpty()
  nisn: string;

  @ApiProperty({
    description: 'Nama lengkap siswa',
    example: 'John Doe',
  })
  @IsString()
  @IsNotEmpty()
  nama: string;

  @ApiProperty({
    description: 'Alamat tempat tinggal siswa',
    example: 'Jl. Merdeka No. 123, Jakarta',
  })
  @IsString()
  @IsNotEmpty()
  alamat: string;

  @ApiProperty({
    description: 'Umur siswa',
    example: 17,
    minimum: 6,
    maximum: 25,
  })
  @IsNumber()
  @Min(6)
  @Max(25)
  umur: number;
}
