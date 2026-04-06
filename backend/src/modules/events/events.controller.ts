import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { EventsService } from './events.service';

@Controller('api/events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  // ==============================
  // 👤 Syifa Rizani (Event User)
  // ==============================
  // PBI #7: Daftar event
  // PBI #8: Detail event
  // PBI #9: Daftar event (List)
  // PBI #19: Upload dokumentasi

  @Get()
  async getAllEvents() {
    return this.eventsService.findAll();
  }

  @Get(':id')
  async getEventById(@Param('id') id: string) {
    return this.eventsService.findById(id);
  }

  // ==============================
  // 👤 Feyza Adyani (Event Admin)
  // ==============================
  // PBI #10: Tambah event
  // PBI #11: Edit event
  // PBI #12: Hapus event
  // PBI #20: Generate sertifikat

  @Post()
  async createEvent(@Body() createEventDto: any) {
    return this.eventsService.create(createEventDto);
  }

  @Put(':id')
  async updateEvent(@Param('id') id: string, @Body() updateEventDto: any) {
    return this.eventsService.update(id, updateEventDto);
  }

  @Delete(':id')
  async deleteEvent(@Param('id') id: string) {
    return this.eventsService.remove(id);
  }
}
