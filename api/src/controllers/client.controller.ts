import { Body, Controller, Get, Post, Put, Query } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { PaymentsService } from '../services/payments.service';


@Controller()
export class ClientController {
  constructor(private readonly prismaService: PrismaService, private readonly paymentsService: PaymentsService) {}

  @Get('api/cliente/consultar')
  consultarCliente(@Query() query: any) {
    return this.prismaService.clients.findUnique({where: {email: query.email}});
  }

  @Get('api/cliente/validar-acceso')
  validateAccess(@Query() query: any) {
    return this.prismaService.clients.findUnique({where: {email: query.email, dob: query.dob}});
  }

  @Post('api/cliente/agregar')
  async create(@Body() clientDto: any) {
    const client = await this.prismaService.clients.create({data: clientDto.client});
  
    for (const plan of clientDto.plans) {

      plan.client_id = client.id;
      plan.fecha_inicio = new Date(plan.fecha_inicio);
      
      const planCreated = await this.prismaService.planes_clientes.create({data: plan});

      // Create payment

      // Fetch the plan details to get the duration
      const planDetails = await this.prismaService.plans.findUnique({
        where: { id: plan.plan_id }
      });
  
      if (!planDetails) {
        throw new Error(`Plan with id ${plan.plan_id} not found`);
      }
      
      await this.paymentsService.createInitialPayment(
        planCreated.id,
        plan.fecha_inicio,
        planDetails);

    }
  
    return client;
  }

  @Get('api/cliente/obtener-clientes')
  obtenerClientes() {
    return this.prismaService.clients.findMany({
      include: {
        planes_clientes: {
          where: {
            plan_id: 3
          },
          select: {
            fecha_inicio: true
          }
        }
      },
      orderBy: {
        id: 'desc'
      }
    });
  }

  @Put('api/cliente/update')
  actualizarCliente(@Body() clientDto: any) {

    clientDto.dob = new Date(clientDto.dob);
    
    var updatedClient = this.prismaService.clients.update({
      where: { id: clientDto.id },
      data: clientDto
    });

    return updatedClient;
  }

  @Get('api/cliente/gender-statistics')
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
