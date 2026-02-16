import { Controller, Get, Query } from '@nestjs/common';
import { PrismaService } from '../prisma.service';


@Controller()
export class StatisticsController {
  constructor(private readonly prismaService: PrismaService) {}

  @Get('api/statistics/revenue-statistics')
  async getRevenueStatistics(@Query() query: any) {
    const startDate = query.startDate ? new Date(query.startDate) : null;
    const endDate = query.endDate ? new Date(query.endDate) : null;

    const whereClause: any = {
      pago_fecha: {
        not: null
      }
    };

    if (startDate && endDate) {
      whereClause.pago_fecha = {
        gte: startDate,
        lte: endDate
      };
    }

    const payments = await this.prismaService.pagos.findMany({
      where: whereClause,
      select: {
        id: true,
        pago_fecha: true,
        cantidad: true,
        concepto: true,
        metodos_pago: {
          select: {
            metodo: true
          }
        }
      },
      orderBy: {
        pago_fecha: 'asc'
      }
    });

    // Calculate totals and group by method
    const totalRevenue = payments.reduce((sum, payment) => 
      sum + Number(payment.cantidad), 0
    );

    const byPaymentMethod = payments.reduce((acc, payment) => {
      const method = payment.metodos_pago?.metodo || 'No especificado';
      if (!acc[method]) {
        acc[method] = { method, total: 0, count: 0 };
      }
      acc[method].total += Number(payment.cantidad);
      acc[method].count += 1;
      return acc;
    }, {} as Record<string, { method: string, total: number, count: number }>);

    // Group by month for time series
    const byMonth = payments.reduce((acc, payment) => {
      if (payment.pago_fecha) {
        const date = new Date(payment.pago_fecha);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        if (!acc[monthKey]) {
          acc[monthKey] = { month: monthKey, total: 0, count: 0 };
        }
        acc[monthKey].total += Number(payment.cantidad);
        acc[monthKey].count += 1;
      }
      return acc;
    }, {} as Record<string, { month: string, total: number, count: number }>);

    return {
      totalRevenue,
      totalPayments: payments.length,
      byPaymentMethod: Object.values(byPaymentMethod),
      byMonth: Object.values(byMonth).sort((a, b) => a.month.localeCompare(b.month)),
      dateRange: {
        start: startDate,
        end: endDate
      }
    };
  }

  @Get('api/statistics/gender-statistics')
  async getGenderStatistics() {
    const clients = await this.prismaService.clients.findMany({
      select: { gender: true }
    });

    const genderCounts = clients.reduce((acc, client) => {
      const gender = client.gender || 'No especificado';
      acc[gender] = (acc[gender] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(genderCounts).map(([gender, count]) => ({
      gender,
      count
    }));
  }
 
}
