import { Injectable } from '@nestjs/common';

@Injectable()
export class EventsService {

  // ==============================
  // 👤 Syifa Rizani (Event User)
  // ==============================
  async findAll() {
    return [
        { id: '1', title: 'Bersih Pantai Kuta', location: 'Bali', quota: 50 }
    ];
  }

  async findById(id: string) {
    return { id, title: 'Bersih Pantai Kuta', location: 'Bali', quota: 50 };
  }

  // ==============================
  // 👤 Feyza Adyani (Event Admin)
  // ==============================
  async create(data: any) {
    return { status: 'success', message: 'Event created', data };
  }

  async update(id: string, data: any) {
    return { status: 'success', message: `Event ${id} updated`, data };
  }

  async remove(id: string) {
    return { status: 'success', message: `Event ${id} deleted` };
  }
}
