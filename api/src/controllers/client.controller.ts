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
    return this.prismaService.clients.findMany();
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
 
  

}
