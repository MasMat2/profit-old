import { PrismaClient } from '../../generated/prisma';
import axios from 'axios';

const prisma = new PrismaClient();

// Base URL for the API - adjust if needed
const API_BASE_URL = 'http://localhost:3000';



async function seedPayments() {

  const memberships = await prisma.planes_clientes.findMany(
    {
      where: {
        fecha_inicio: {
          lt: new Date()
        }
      }
    }
  );

  var count = memberships.length;
  var successCount = 0;
  var errorCount = 0;

  for (let i = 0; i < count; i++) {
    const paymentInfo = {
      membership_id: memberships[i].id,
      method: Math.floor(Math.random() * 3) + 1,
    };

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/payment/guardarPago`,
        paymentInfo,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      successCount++;
      console.log(`✅ [${successCount}/${count}] Created: ${memberships[i].id}`);
    } catch (error: any) {
      errorCount++;
      console.error(`❌ [${i + 1}/${count}] Failed to create: ${memberships[i].id}`);
      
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
  
  console.log(`📋 Seeding payments...\n`);
  
  try {
    await seedPayments();
  } catch (error) {
    console.error('💥 Seeding failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
