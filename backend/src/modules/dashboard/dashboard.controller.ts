import { Controller, Get } from '@nestjs/common';
import { DashboardService } from './dashboard.service';

// ==============================
// 👤 Muhammad Faris Alfaqih (Dashboard)
// ==============================
// PBI #1: Melihat total event
// PBI #2: Melihat jumlah relawan
// PBI #3: Melihat total sampah
// PBI #17: Enhancement dashboard

@Controller('api/dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('summary')
  async getDashboardSummary() {
    return await this.dashboardService.getSummary();
  }
}
