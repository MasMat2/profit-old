import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { Decimal } from "@prisma/client/runtime/library";
import { DateUtils } from "../utils/date.utils";

@Injectable()
export class PaymentsService {
  constructor(private readonly prisma: PrismaService) {}
  
  async createInitialPayment(
    membershipId: number,
    fechaInicio: Date,
    planDetails: { 
        name: string; 
        price: Decimal; 
        monthly_payment: boolean | null; 
        duration: number 
  }) {
        const nombre_mes = DateUtils.getMonthName(fechaInicio);
        const año = fechaInicio.getFullYear();
        const concepto = `Mensualidad ${nombre_mes} ${año} - ${planDetails.name}`;
        const fecha_inicio = new Date(fechaInicio);
        const fecha_fin = new Date(fechaInicio);
        if (planDetails.monthly_payment) {
            // add 31 days
            fecha_fin.setMonth(fecha_fin.getMonth() + 1);
        } else {
            fecha_fin.setDate(fecha_fin.getDate() + planDetails.duration);
        }

        await this.prisma.pagos.create({data: {
            planes_clientes_id: membershipId,
            pago_fecha: null,
            concepto: concepto,
            periodo_inicio: fecha_inicio,
            periodo_fin: fecha_fin,
            cantidad: planDetails.price,
            metodo_pago_id: null,
        }});
    
  }
}