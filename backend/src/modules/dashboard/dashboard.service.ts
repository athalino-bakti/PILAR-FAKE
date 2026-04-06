import { Injectable } from '@nestjs/common';

// ==============================
// 👤 Muhammad Faris Alfaqih (Dashboard)
// ==============================
// PBI #1: Melihat total event
// PBI #2: Melihat jumlah relawan
// PBI #3: Melihat total sampah
// PBI #17: Enhancement dashboard

@Injectable()
export class DashboardService {
  constructor() {}

  async getSummary() {
    // Simulasi respons dari Prisma DB
    // return {
    //   totalEvents: await this.prisma.event.count(),
    //   totalVolunteers: await this.prisma.user.count({ where: { role: 'RELAWAN' } }),
    //   totalTrashKg: await this.prisma.report.aggregate({ _sum: { totalSampah: true } }),
    // }
    return {
      status: 'success',
      data: {
        totalEvents: 24,
        totalVolunteers: 150,
        totalTrashKg: 12500.5,
      }
    };
  }
}
