import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { budgets, jurisdictions, departments, lineItems, users, revenueSourcesIds } from '../../core/db/schema';

// Sample data for development
const sampleData = {
  jurisdictions: [
    {
      id: 'city-indianapolis',
      name: 'City of Indianapolis',
      type: 'city' as const,
      population: 887642,
      website: 'https://www.indy.gov',
      state: 'Indiana',
      county: 'Marion',
      establishedYear: 1821
    },
    {
      id: 'marion-county',
      name: 'Marion County',
      type: 'county' as const,
      population: 964582,
      website: 'https://www.indy.gov/county',
      state: 'Indiana',
      county: 'Marion',
      establishedYear: 1822
    },
    {
      id: 'state-indiana',
      name: 'State of Indiana',
      type: 'state' as const,
      population: 6805663,
      website: 'https://www.in.gov',
      state: 'Indiana',
      county: null,
      establishedYear: 1816
    }
  ],

  budgets: [
    {
      id: 'indy-2024',
      jurisdictionId: 'city-indianapolis',
      fiscalYear: 2024,
      budgetType: 'adopted' as const,
      status: 'published' as const,
      totalRevenue: 1500000000,
      totalExpenses: 1450000000,
      netPosition: 50000000,
      description: '2024 Adopted Budget for City of Indianapolis',
      adoptedDate: new Date('2023-11-15'),
      effectiveDate: new Date('2024-01-01')
    },
    {
      id: 'marion-2024',
      jurisdictionId: 'marion-county',
      fiscalYear: 2024,
      budgetType: 'adopted' as const,
      status: 'published' as const,
      totalRevenue: 800000000,
      totalExpenses: 780000000,
      netPosition: 20000000,
      description: '2024 Adopted Budget for Marion County',
      adoptedDate: new Date('2023-10-30'),
      effectiveDate: new Date('2024-01-01')
    },
    {
      id: 'indy-2025',
      jurisdictionId: 'city-indianapolis',
      fiscalYear: 2025,
      budgetType: 'proposed' as const,
      status: 'review' as const,
      totalRevenue: 1600000000,
      totalExpenses: 1550000000,
      netPosition: 50000000,
      description: '2025 Proposed Budget for City of Indianapolis',
      adoptedDate: null,
      effectiveDate: new Date('2025-01-01')
    }
  ],

  departments: [
    {
      id: 'indy-public-safety',
      budgetId: 'indy-2024',
      name: 'Public Safety',
      code: 'PS',
      description: 'Police, Fire, and Emergency Services',
      allocatedBudget: 500000000,
      spentAmount: 125000000,
      remainingBudget: 375000000
    },
    {
      id: 'indy-infrastructure',
      budgetId: 'indy-2024',
      name: 'Infrastructure',
      code: 'INF',
      description: 'Roads, Water, Sewer, and Public Works',
      allocatedBudget: 300000000,
      spentAmount: 75000000,
      remainingBudget: 225000000
    },
    {
      id: 'indy-parks-rec',
      budgetId: 'indy-2024',
      name: 'Parks and Recreation',
      code: 'PR',
      description: 'Parks, Recreation Centers, and Community Programs',
      allocatedBudget: 150000000,
      spentAmount: 37500000,
      remainingBudget: 112500000
    },
    {
      id: 'indy-admin',
      budgetId: 'indy-2024',
      name: 'Administration',
      code: 'ADM',
      description: 'City Administration and Support Services',
      allocatedBudget: 100000000,
      spentAmount: 25000000,
      remainingBudget: 75000000
    }
  ],

  lineItems: [
    // Public Safety Line Items
    {
      id: 'ps-salaries',
      departmentId: 'indy-public-safety',
      category: 'Personnel',
      subcategory: 'Salaries',
      description: 'Police and Fire Department Salaries',
      budgetedAmount: 300000000,
      actualAmount: 75000000,
      fundSource: 'General Fund',
      accountCode: '100-001',
      objectCode: '5100',
      isCapitalExpense: false,
      isRecurring: true,
      priority: 'high' as const
    },
    {
      id: 'ps-benefits',
      departmentId: 'indy-public-safety',
      category: 'Personnel',
      subcategory: 'Benefits',
      description: 'Employee Benefits and Insurance',
      budgetedAmount: 100000000,
      actualAmount: 25000000,
      fundSource: 'General Fund',
      accountCode: '100-002',
      objectCode: '5200',
      isCapitalExpense: false,
      isRecurring: true,
      priority: 'high' as const
    },
    {
      id: 'ps-equipment',
      departmentId: 'indy-public-safety',
      category: 'Equipment',
      subcategory: 'Vehicles',
      description: 'Police Cars and Fire Trucks',
      budgetedAmount: 50000000,
      actualAmount: 12500000,
      fundSource: 'Capital Fund',
      accountCode: '200-001',
      objectCode: '6100',
      isCapitalExpense: true,
      isRecurring: false,
      priority: 'medium' as const
    },
    // Infrastructure Line Items
    {
      id: 'inf-road-maintenance',
      departmentId: 'indy-infrastructure',
      category: 'Maintenance',
      subcategory: 'Road Repairs',
      description: 'Street Repairs and Maintenance',
      budgetedAmount: 150000000,
      actualAmount: 37500000,
      fundSource: 'Highway Fund',
      accountCode: '300-001',
      objectCode: '5300',
      isCapitalExpense: false,
      isRecurring: true,
      priority: 'high' as const
    },
    {
      id: 'inf-water-system',
      departmentId: 'indy-infrastructure',
      category: 'Utilities',
      subcategory: 'Water Treatment',
      description: 'Water Treatment and Distribution',
      budgetedAmount: 100000000,
      actualAmount: 25000000,
      fundSource: 'Water Fund',
      accountCode: '400-001',
      objectCode: '5400',
      isCapitalExpense: false,
      isRecurring: true,
      priority: 'high' as const
    }
  ],

  revenueSourcesIds: [
    {
      id: 'indy-property-tax',
      budgetId: 'indy-2024',
      category: 'taxes' as const,
      subcategory: 'Property Tax',
      description: 'Residential and Commercial Property Taxes',
      projectedAmount: 600000000,
      actualAmount: 150000000,
      isRecurring: true,
      reliability: 'high' as const,
      seasonalityFactor: 1.2,
      collectionMethod: 'County Treasurer',
      collectionTimeline: 'May and November'
    },
    {
      id: 'indy-income-tax',
      budgetId: 'indy-2024',
      category: 'taxes' as const,
      subcategory: 'Local Income Tax',
      description: 'Local Income Tax (LIT)',
      projectedAmount: 400000000,
      actualAmount: 100000000,
      isRecurring: true,
      reliability: 'high' as const,
      seasonalityFactor: 1.0,
      collectionMethod: 'State Revenue',
      collectionTimeline: 'Monthly'
    },
    {
      id: 'indy-fees',
      budgetId: 'indy-2024',
      category: 'fees' as const,
      subcategory: 'Service Fees',
      description: 'Building Permits, Licenses, and Service Fees',
      projectedAmount: 200000000,
      actualAmount: 50000000,
      isRecurring: true,
      reliability: 'medium' as const,
      seasonalityFactor: 0.8,
      collectionMethod: 'Direct Collection',
      collectionTimeline: 'Ongoing'
    },
    {
      id: 'indy-grants',
      budgetId: 'indy-2024',
      category: 'grants' as const,
      subcategory: 'Federal Grants',
      description: 'Federal and State Grant Funding',
      projectedAmount: 150000000,
      actualAmount: 37500000,
      isRecurring: false,
      reliability: 'low' as const,
      seasonalityFactor: 0.5,
      collectionMethod: 'Grant Applications',
      collectionTimeline: 'Varies'
    }
  ],

  users: [
    {
      id: 'admin-user',
      email: 'admin@unionapp.dev',
      name: 'System Administrator',
      role: 'admin' as const,
      isActive: true,
      createdAt: new Date('2024-01-01'),
      lastLoginAt: new Date()
    },
    {
      id: 'analyst-user',
      email: 'analyst@unionapp.dev',
      name: 'Budget Analyst',
      role: 'analyst' as const,
      isActive: true,
      createdAt: new Date('2024-01-15'),
      lastLoginAt: new Date()
    },
    {
      id: 'viewer-user',
      email: 'citizen@example.com',
      name: 'Public Viewer',
      role: 'viewer' as const,
      isActive: true,
      createdAt: new Date('2024-02-01'),
      lastLoginAt: new Date()
    }
  ]
};

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

    // Initialize database connection
    const connectionString = process.env.DATABASE_URL || 
      'postgresql://unionapp:password@localhost:5432/unionapp_dev';
    
    const client = postgres(connectionString);
    const db = drizzle(client);

    console.log('📡 Connected to database');

    // Clear existing data (in reverse order of dependencies)
    console.log('🧹 Clearing existing data...');
    await db.delete(lineItems);
    await db.delete(departments);
    await db.delete(revenueSourcesIds);
    await db.delete(budgets);
    await db.delete(jurisdictions);
    await db.delete(users);

    // Insert jurisdictions
    console.log('🏛️ Inserting jurisdictions...');
    await db.insert(jurisdictions).values(sampleData.jurisdictions);

    // Insert users
    console.log('👥 Inserting users...');
    await db.insert(users).values(sampleData.users);

    // Insert budgets
    console.log('💰 Inserting budgets...');
    await db.insert(budgets).values(sampleData.budgets);

    // Insert revenue sourceIds
    console.log('💵 Inserting revenue sourceIds...');
    await db.insert(revenueSourcesIds).values(sampleData.revenueSourcesIds);

    // Insert departments
    console.log('🏢 Inserting departments...');
    await db.insert(departments).values(sampleData.departments);

    // Insert line items
    console.log('📋 Inserting line items...');
    await db.insert(lineItems).values(sampleData.lineItems);

    // Close connection
    await client.end();

    console.log('✅ Database seeding completed successfully!');
    console.log('\n📊 Seeded data summary:');
    console.log(`   ${sampleData.jurisdictions.length} jurisdictions`);
    console.log(`   ${sampleData.users.length} users`);
    console.log(`   ${sampleData.budgets.length} budgets`);
    console.log(`   ${sampleData.revenueSourcesIds.length} revenue sourceIds`);
    console.log(`   ${sampleData.departments.length} departments`);
    console.log(`   ${sampleData.lineItems.length} line items`);

    console.log('\n🔐 Test user accounts:');
    console.log('   Admin: admin@unionapp.dev');
    console.log('   Analyst: analyst@unionapp.dev');
    console.log('   Viewer: citizen@example.com');

  } catch (error) {
    console.error('❌ Database seeding failed:', error);
    process.exit(1);
  }
}

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase();
}

export { seedDatabase, sampleData };