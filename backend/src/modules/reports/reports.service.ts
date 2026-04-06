import { Injectable } from '@nestjs/common';

// ==============================
// 👤 Naufal Athalino (Monitoring & Laporan)
// ==============================
// PBI #15: Status partisipasi (relawan)
// PBI #16: Monitoring statistik
// PBI #22: Laporan kegiatan

@Injectable()
export class ReportsService {
  async getStatistics() {
    return { totalEvents: 10, totalTrash: 500 };
  }

  async generateReport(eventId: string) {
    return { fileUrl: '/reports/event-1.pdf' };
  }
}
