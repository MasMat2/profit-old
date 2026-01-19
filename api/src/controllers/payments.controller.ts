import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { PaymentsService } from '../services/payments.service';


@Controller()
export class PaymentsController {
  constructor(private readonly prismaService: PrismaService, private readonly paymentsService: PaymentsService) {}


  @Get('api/payment/consultarPorCliente')
  consultarPorCliente(@Query() query: any) {
    return this.prismaService.pagos.findMany({
      where: {
        planes_clientes: {
          client_id: Number(query.client_id)
        }
      },
      include: {
        planes_clientes: {
          include: {
            plans: true
          }
        }, 
        metodos_pago: {
          select: {
            metodo: true
          }
        }
      },
      orderBy: {
        id: 'desc'
      }
    });
  }

  @Post('api/payment/guardarPago')
  async guardarPago(@Body() paymentInfo: any) {
    // consultar ultimo pago del plan
    // asignar fecha de pago y metodo de pago
    const pago = await this.prismaService.pagos.findFirst({
      where: {
        planes_clientes_id: paymentInfo.membership_id,
        pago_fecha: null
      }
    });

    if (pago) {
      pago.pago_fecha = new Date();
      pago.metodo_pago_id = paymentInfo.method;
      await this.prismaService.pagos.update({
        where: {
          id: pago.id
        },
        data: pago
      });

      const membership = await this.prismaService.planes_clientes.findUnique({
        where: { id: pago.planes_clientes_id },
        include: {
          plans: true
        }
      });

      if(membership?.plans.monthly_payment) {
        const planDetails = membership?.plans;
      
        if (!planDetails) {
          throw new Error(`Plan with id ${pago.planes_clientes_id} not found`);
        }
        

        const fecha_inicio = new Date(pago.periodo_fin);
        fecha_inicio.setDate(fecha_inicio.getDate() + 1);

        await this.paymentsService.createInitialPayment(
          pago.planes_clientes_id,
          fecha_inicio,
          planDetails
        );
      }


    }

    return;
    
  }


  @Get('api/payment/consultarMetodosPago')
  consultarMetodosPago() {
    return this.prismaService.metodos_pago.findMany();
  }

  @Get('api/payment/revenue-statistics')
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



}
