import { Injectable } from '@nestjs/common';

// ==============================
// 👤 Marshall Rasendria (Partisipasi)
// ==============================
// PBI #13: Daftar peserta
// PBI #14: Status partisipasi
// PBI #21: Input sampah

@Injectable()
export class ParticipationService {
  async getParticipants(eventId: string) {
    return [];
  }

  async updateStatus(participantId: string, status: string) {
    return { status: 'updated' };
  }
}
