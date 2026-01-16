# Client Seeding Script

This script populates the database with dummy client data using the existing API endpoint, ensuring that all business logic (including payment creation) is properly executed.

## Features

- ✅ Uses the `/api/cliente/agregar` endpoint to simulate real frontend behavior
- ✅ Automatically creates payments through the existing payment service
- ✅ Each client gets 1-3 random plans assigned
- ✅ Generates realistic Spanish names, addresses, and contact information
- ✅ Creates diverse gender distribution for testing statistics
- ✅ Random dates of birth (18-65 years old)
- ✅ Random plan start dates (within last 6 months)

## Prerequisites

1. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Ensure your API server is running**:
   ```bash
   npm run start:dev
   ```
   The server should be accessible at `http://localhost:3000`

3. **Ensure you have plans in the database**:
   - The script will fetch existing plans and assign them to clients
   - If no plans exist, the script will exit with an error

## Usage

### Seed 30 clients (default):
```bash
npm run seed:clients
```

### Seed a custom number of clients:
```bash
npm run seed:clients 50
```
or directly with ts-node:
```bash
ts-node -r tsconfig-paths/register src/scripts/seed-clients.ts 50
```

## What Gets Created

For each client, the script creates:

1. **Client record** with:
   - First and last name (Spanish names)
   - Unique email address
   - Phone number
   - Date of birth
   - Gender (Masculino/Femenino/Otro)
   - Address
   - Medical notes (optional)

2. **Plan assignments** (1-3 plans per client):
   - Each plan gets a random start date
   - Plans are unique per client (no duplicates)

3. **Payments** (automatically created by the backend):
   - Initial payment for each plan
   - Proper billing periods
   - Transaction IDs

## Example Output

```
🌱 Starting client seeding process...

✅ Found 5 plans in database

✅ [1/30] Created: Juan García with 2 plan(s)
✅ [2/30] Created: María Rodríguez with 1 plan(s)
✅ [3/30] Created: Carlos López with 3 plan(s)
...

📊 Seeding Summary:
   ✅ Successful: 28
   ❌ Failed: 2
   📈 Total: 30
```

## Customization

You can modify the script to adjust:

- **Name lists**: Edit `firstNames` and `lastNames` arrays
- **Gender options**: Modify the `genders` array
- **Address pool**: Update the `addresses` array
- **Date ranges**: Adjust `dobStart`/`dobEnd` for age ranges
- **Number of plans**: Change the `numPlans` calculation
- **API URL**: Update `API_BASE_URL` if using a different port

## Troubleshooting

### Error: "No plans found in database"
- Make sure you have created plans before running this script
- Check your database connection

### Error: "Failed to create client"
- Ensure the API server is running
- Check that the endpoint URL is correct
- Verify database credentials

### Connection refused
- Make sure the API is running on port 3000
- Update `API_BASE_URL` in the script if using a different port

## Notes

- The script includes a 100ms delay between requests to avoid overwhelming the server
- Email addresses use the format: `firstname.lastname{index}@example.com`
- All dates are properly formatted for PostgreSQL
- The script automatically handles the creation of `planes_clientes` and `pagos` records through the backend endpoint
