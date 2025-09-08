import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreateSiswaDto } from './dto/create-siswa.dto';
import { UpdateSiswaDto } from './dto/update-siswa.dto';
import { Siswa } from './entities/siswa.entity';

@Injectable()
export class SiswaService {
  private siswaArray: Siswa[] = [
    {
      nisn: '1234567890',
      nama: 'Ahmad Ipin R1m',
      alamat: 'Jl. Animal No. 15, Malang',
      umur: 17,
    },
    {
      nisn: '0987654321',
      nama: 'Baniban Esbeye R1m',
      alamat: 'Jl. Kebun No. 28, Malang',
      umur: 16,
    },
    {
      nisn: '98765432101',
      nama: 'Yanto Kopling',
      alamat: 'Jl. Ninjass No. 20, Ngalam',
      umur: 200,
    },
  ];

  create(createSiswaDto: CreateSiswaDto): Siswa {
    const existingSiswa = this.siswaArray.find(
      (siswa) => siswa.nisn === createSiswaDto.nisn,
    );
    if (existingSiswa) {
      throw new ConflictException(
        `Siswa dengan NISN ${createSiswaDto.nisn} sudah ada`,
      );
    }

    const newSiswa = new Siswa(
      createSiswaDto.nisn,
      createSiswaDto.nama,
      createSiswaDto.alamat,
      createSiswaDto.umur,
    );

    this.siswaArray.push(newSiswa);
    return newSiswa;
  }

  findAll(): Siswa[] {
    return this.siswaArray;
  }

  findOne(nisn: string): Siswa {
    const siswa = this.siswaArray.find((s) => s.nisn === nisn);
    if (!siswa) {
      throw new NotFoundException(`Siswa dengan NISN ${nisn} tidak ditemukan`);
    }
    return siswa;
  }

  update(nisn: string, updateSiswaDto: UpdateSiswaDto): Siswa {
    const siswaIndex = this.siswaArray.findIndex((s) => s.nisn === nisn);
    if (siswaIndex === -1) {
      throw new NotFoundException(`Siswa dengan NISN ${nisn} tidak ditemukan`);
    }

    if (updateSiswaDto.nisn && updateSiswaDto.nisn !== nisn) {
      const existingSiswa = this.siswaArray.find(
        (s) => s.nisn === updateSiswaDto.nisn,
      );
      if (existingSiswa) {
        throw new ConflictException(
          `Siswa dengan NISN ${updateSiswaDto.nisn} sudah ada`,
        );
      }
    }

    this.siswaArray[siswaIndex] = {
      ...this.siswaArray[siswaIndex],
      ...updateSiswaDto,
    };

    return this.siswaArray[siswaIndex];
  }

  remove(nisn: string): { message: string } {
    const siswaIndex = this.siswaArray.findIndex((s) => s.nisn === nisn);
    if (siswaIndex === -1) {
      throw new NotFoundException(`Siswa dengan NISN ${nisn} tidak ditemukan`);
    }

    this.siswaArray.splice(siswaIndex, 1);
    return { message: `Siswa dengan NISN ${nisn} berhasil dihapus` };
  }

  // Method tambahan untuk pencarian
  findByName(nama: string): Siswa[] {
    return this.siswaArray.filter((siswa) =>
      siswa.nama.toLowerCase().includes(nama.toLowerCase()),
    );
  }

  findByAge(minAge: number, maxAge: number): Siswa[] {
    return this.siswaArray.filter(
      (siswa) => siswa.umur >= minAge && siswa.umur <= maxAge,
    );
  }
}
