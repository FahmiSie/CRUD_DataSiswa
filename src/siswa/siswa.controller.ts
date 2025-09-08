import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  Query,
  ValidationPipe,
  UsePipes
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { SiswaService } from './siswa.service';
import { CreateSiswaDto } from './dto/create-siswa.dto';
import { UpdateSiswaDto } from './dto/update-siswa.dto';

@ApiTags('Siswa')
@Controller('siswa')
export class SiswaController {
  constructor(private readonly siswaService: SiswaService) {}

  @Post()
  @ApiOperation({ summary: 'Tambah siswa baru' })
  @ApiResponse({ status: 201, description: 'Siswa berhasil ditambahkan' })
  @ApiResponse({ status: 409, description: 'NISN sudah ada' })
  @UsePipes(new ValidationPipe())
  create(@Body() createSiswaDto: CreateSiswaDto) {
    return this.siswaService.create(createSiswaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Ambil semua data siswa' })
  @ApiResponse({ status: 200, description: 'Berhasil mengambil semua data siswa' })
  findAll() {
    return this.siswaService.findAll();
  }

  @Get('search')
  @ApiOperation({ summary: 'Cari siswa berdasarkan nama' })
  @ApiQuery({ name: 'nama', required: true, description: 'Nama siswa yang dicari' })
  @ApiResponse({ status: 200, description: 'Hasil pencarian siswa' })
  searchByName(@Query('nama') nama: string) {
    return this.siswaService.findByName(nama);
  }

  @Get('age')
  @ApiOperation({ summary: 'Cari siswa berdasarkan rentang umur' })
  @ApiQuery({ name: 'min', required: true, description: 'Umur minimum' })
  @ApiQuery({ name: 'max', required: true, description: 'Umur maksimum' })
  @ApiResponse({ status: 200, description: 'Siswa dalam rentang umur' })
  findByAge(@Query('min') minAge: string, @Query('max') maxAge: string) {
    return this.siswaService.findByAge(parseInt(minAge), parseInt(maxAge));
  }

  @Get(':nisn')
  @ApiOperation({ summary: 'Ambil data siswa berdasarkan NISN' })
  @ApiParam({ name: 'nisn', description: 'NISN siswa' })
  @ApiResponse({ status: 200, description: 'Data siswa ditemukan' })
  @ApiResponse({ status: 404, description: 'Siswa tidak ditemukan' })
  findOne(@Param('nisn') nisn: string) {
    return this.siswaService.findOne(nisn);
  }

  @Patch(':nisn')
  @ApiOperation({ summary: 'Update data siswa' })
  @ApiParam({ name: 'nisn', description: 'NISN siswa yang akan diupdate' })
  @ApiResponse({ status: 200, description: 'Data siswa berhasil diupdate' })
  @ApiResponse({ status: 404, description: 'Siswa tidak ditemukan' })
  @UsePipes(new ValidationPipe())
  update(@Param('nisn') nisn: string, @Body() updateSiswaDto: UpdateSiswaDto) {
    return this.siswaService.update(nisn, updateSiswaDto);
  }

  @Delete(':nisn')
  @ApiOperation({ summary: 'Hapus data siswa' })
  @ApiParam({ name: 'nisn', description: 'NISN siswa yang akan dihapus' })
  @ApiResponse({ status: 200, description: 'Siswa berhasil dihapus' })
  @ApiResponse({ status: 404, description: 'Siswa tidak ditemukan' })
  remove(@Param('nisn') nisn: string) {
    return this.siswaService.remove(nisn);
  }
}