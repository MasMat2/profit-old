import { PrismaClient } from '../../generated/prisma';
import axios from 'axios';

const prisma = new PrismaClient();

// Base URL for the API - adjust if needed
const API_BASE_URL = 'http://localhost:3000';

// Dummy data generators
// const firstNames = [
//   'Juan', 'María', 'Carlos', 'Ana', 'Luis', 'Patricia', 'José', 'Laura',
//   'Miguel', 'Carmen', 'Francisco', 'Isabel', 'Antonio', 'Elena', 'Manuel',
//   'Rosa', 'Pedro', 'Sofía', 'Javier', 'Lucía', 'Diego', 'Marta', 'Alejandro',
//   'Cristina', 'Fernando', 'Paula', 'Roberto', 'Andrea', 'Sergio', 'Gabriela'
// ];

const maleNames = [
  'Juan Carlos', 'Luis Miguel', 'José Antonio', 'Carlos Alberto', 
  'Miguel Ángel', 'Francisco Javier', 'Pedro Luis', 'Antonio Manuel',
  'Diego Alejandro', 'Javier Eduardo', 'Fernando José', 'Roberto Carlos',
  'Sergio Daniel', 'Alejandro David', 'Manuel Enrique', 'Ricardo Andrés',
  'Eduardo Rafael', 'Daniel Arturo', 'Jorge Luis', 'Raúl Ernesto'
];

const femaleNames = [
  'María Elena', 'Ana Patricia', 'Laura Isabel', 'Carmen Rosa',
  'Patricia Andrea', 'Isabel Cristina', 'Rosa María', 'Sofía Victoria',
  'Lucía Fernanda', 'Marta Gabriela', 'Cristina Alejandra', 'Paula Beatriz',
  'Andrea Valentina', 'Gabriela Monserrat', 'Elena Guadalupe', 'Carolina Sofía',
  'Daniela Paola', 'Mariana Isabel', 'Adriana Leticia', 'Fernanda Esther'
];

const firstNames = [...maleNames, ...femaleNames];

const lastNames = [
  'García', 'Rodríguez', 'Martínez', 'López', 'González', 'Pérez', 'Sánchez',
  'Ramírez', 'Torres', 'Flores', 'Rivera', 'Gómez', 'Díaz', 'Cruz', 'Morales',
  'Reyes', 'Jiménez', 'Hernández', 'Ruiz', 'Mendoza', 'Castillo', 'Vargas',
  'Ortiz', 'Romero', 'Silva', 'Castro', 'Medina', 'Guerrero', 'Ramos', 'Núñez'
];

const genders = ['Masculino', 'Femenino', 'Otro'];

const addresses = [
  'Calle Principal 123, Centro',
  'Avenida Libertad 456, Norte',
  'Boulevard Reforma 789, Sur',
  'Calle Juárez 321, Este',
  'Avenida Independencia 654, Oeste',
  'Calle Morelos 987, Centro Histórico',
  'Boulevard Constitución 147, Zona Rosa',
  'Avenida Revolución 258, Polanco',
  'Calle Hidalgo 369, Condesa',
  'Avenida Insurgentes 741, Roma Norte'
];

const medicalNotes = [
  'Sin condiciones médicas reportadas',
  'Alergia a ciertos alimentos',
  'Presión arterial controlada',
  'Diabetes tipo 2 en tratamiento',
  'Lesión previa en rodilla izquierda',
  'Ninguna observación',
  'Asma leve controlada',
  'Problemas de espalda baja',
  null,
  null
];

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomDate(start: Date, end: Date): string {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  // Set time to midnight to get clean date
  date.setHours(0, 0, 0, 0);
  return date.toISOString();
}

function getRandomPhone(): string {
  const area = Math.floor(Math.random() * 900) + 100;
  const prefix = Math.floor(Math.random() * 900) + 100;
  const line = Math.floor(Math.random() * 9000) + 1000;
  return `${area}-${prefix}-${line}`;
}

async function seedClients(count: number = 30) {
  console.log('🌱 Starting client seeding process...\n');

  // Fetch available plans
  const plans = await prisma.plans.findMany({
    include: {
      category: true
    }
  });

  if (plans.length === 0) {
    console.error('❌ No plans found in database. Please create plans first.');
    return;
  }

  console.log(`✅ Found ${plans.length} plans in database`);
  
  const inscriptionPlanCheck = plans.find(p => p.name.toLowerCase().includes('inscripcion'));
  if (inscriptionPlanCheck) {
    console.log(`✅ Inscription plan found: "${inscriptionPlanCheck.name}" (ID: ${inscriptionPlanCheck.id})`);
    console.log(`   All clients will be assigned this plan\n`);
  } else {
    console.log(`⚠️  Warning: No inscription plan found - clients will only get random plans\n`);
  }

  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - 6); // 6 months ago
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + 10); 

  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < count; i++) {
    console.log(`\nClient ${i + 1} of ${count}`);
    const firstName = getRandomElement(firstNames);
    const lastName = getRandomElement(lastNames) + ' ' + getRandomElement(lastNames);
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`;
    
    // Random DOB between 18 and 65 years old
    const dobStart = new Date();
    dobStart.setFullYear(dobStart.getFullYear() - 65);
    const dobEnd = new Date();
    dobEnd.setFullYear(dobEnd.getFullYear() - 18);

    // Each client gets the inscription plan + 0-2 additional random plans
    const selectedPlans: Array<{ plan_id: number; fecha_inicio: string }> = [];
    const usedPlanIds = new Set<number>();

    // Find the inscription plan
    const inscriptionPlan = plans.find(p => p.name.toLowerCase().includes('inscripcion'));
    
    // Always add the inscription plan first
      const inscriptionStartDate = getRandomDate(startDate, endDate);
    if (inscriptionPlan) {
      selectedPlans.push({
        plan_id: inscriptionPlan.id,
        fecha_inicio: inscriptionStartDate
      });
      usedPlanIds.add(inscriptionPlan.id);
    }

     // Add exactly 1 plan that doesn't include "inscripcion"
    const nonInscriptionPlans = plans.filter(p =>
        !p.name.toLowerCase().includes('inscripcion')
    );

    let plan: typeof plans[0];
    plan = getRandomElement(nonInscriptionPlans);
    
    // Random start date for this plan (within last 6 months)
    const planStartDate = getRandomDate(new Date(inscriptionStartDate), endDate);
    
    selectedPlans.push({
        plan_id: plan.id,
        fecha_inicio: planStartDate
    });

    const clientData = {
      client: {
        first_name: firstName,
        last_name: lastName,
        email: email,
        phone: getRandomPhone(),
        dob: getRandomDate(dobStart, dobEnd),
        gender: getRandomElement(genders),
        address: getRandomElement(addresses),
        medical_notes: getRandomElement(medicalNotes)
      },
      plans: selectedPlans
    };

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/cliente/agregar`,
        clientData,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      successCount++;
      console.log(`✅ [${successCount}/${count}] Created: ${firstName} ${lastName} with ${selectedPlans.length} plan(s)`);
    } catch (error: any) {
      errorCount++;
      console.error(`❌ [${i + 1}/${count}] Failed to create: ${firstName} ${lastName}`);
      if (error.response) {
        console.error(`   Error: ${error.response.status} - ${error.response.data?.message || error.response.statusText}`);
      } else {
        console.error(`   Error: ${error.message}`);
      }
    }

    // Small delay to avoid overwhelming the server
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  console.log('\n📊 Seeding Summary:');
  console.log(`   ✅ Successful: ${successCount}`);
  console.log(`   ❌ Failed: ${errorCount}`);
  console.log(`   📈 Total: ${count}`);
}

async function main() {
  const count = parseInt(process.argv[2]) || 30;
  
  console.log(`📋 Seeding ${count} clients...\n`);
  
  try {
    await seedClients(count);
  } catch (error) {
    console.error('💥 Seeding failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
