// User interface
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  country: string;
  joinedAt: string;
}

// Date formatting
function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Generate large dataset
function generateUsers(): User[] {
  const users: User[] = [];
  
  // Extended name lists for variety
  const firstNames = [
    'James', 'John', 'Robert', 'Michael', 'William', 'David', 'Richard', 'Joseph', 'Thomas', 'Charles',
    'Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen',
    'Mohammed', 'Ahmed', 'Fatima', 'Aisha', 'Omar', 'Ali', 'Hassan', 'Amina', 'Zainab', 'Ibrahim',
    'Wei', 'Ming', 'Yuki', 'Sakura', 'Juan', 'Maria', 'Carlos', 'Ana', 'Luis', 'Sofia',
    'Raj', 'Priya', 'Amit', 'Anjali', 'Sanjay', 'Deepa', 'Arjun', 'Kavita', 'Rohan', 'Neha',
    'Chen', 'Liu', 'Wang', 'Zhang', 'Kim', 'Park', 'Tanaka', 'Sato', 'Silva', 'Santos',
    'Emma', 'Olivia', 'Ava', 'Isabella', 'Sophia', 'Mia', 'Charlotte', 'Amelia', 'Harper', 'Evelyn',
    'Liam', 'Noah', 'Oliver', 'Elijah', 'Lucas', 'Mason', 'Logan', 'Alexander', 'Ethan', 'Jacob',
    'Daniel', 'Matthew', 'Henry', 'Jackson', 'Sebastian', 'Jack', 'Aiden', 'Owen', 'Samuel', 'Leo',
    'Grace', 'Chloe', 'Lily', 'Hannah', 'Ella', 'Scarlett', 'Victoria', 'Madison', 'Eleanor', 'Avery'
  ];

  const lastNames = [
    'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
    'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
    'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson',
    'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
    'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts',
    'Gomez', 'Phillips', 'Evans', 'Turner', 'Diaz', 'Parker', 'Cruz', 'Edwards', 'Collins', 'Reyes',
    'Stewart', 'Morris', 'Murphy', 'Cook', 'Rogers', 'Morgan', 'Peterson', 'Cooper', 'Reed', 'Bailey',
    'Bell', 'Murphy', 'Rivera', 'Richardson', 'Cox', 'Howard', 'Ward', 'Torres', 'Peterson', 'Gray'
  ];

  const countries = [
    'USA', 'UK', 'Canada', 'Australia', 'Germany', 'France', 'Spain', 'Italy', 'Netherlands',
    'India', 'Singapore', 'Japan', 'South Korea', 'China', 'Brazil', 'Mexico', 'Argentina',
    'Nigeria', 'Kenya', 'South Africa', 'UAE', 'Saudi Arabia', 'Egypt', 'Turkey', 'Russia',
    'Poland', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Belgium', 'Switzerland', 'Austria',
    'Portugal', 'Greece', 'Ireland', 'New Zealand', 'Thailand', 'Vietnam', 'Philippines',
    'Indonesia', 'Malaysia', 'Pakistan', 'Bangladesh', 'Colombia', 'Chile', 'Peru', 'Venezuela'
  ];

  const roles = ['User', 'Admin', 'Manager', 'Developer', 'Designer', 'Analyst', 'Support', 'Sales', 'Marketing', 'HR'];
  // const statuses = ['Active', 'Inactive', 'Suspended'];

  // 3 months ago to today
  const today = new Date();
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - 3); // 3 MONTHS
  
  let userId = 1;
  let currentDate = new Date(startDate);
  
  // Generate users for each day
  while (currentDate <= today) {
    // 100-150 users per day
    const usersPerDay = 100 + Math.floor(Math.random() * 51);
    
    for (let i = 0; i < usersPerDay; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const country = countries[Math.floor(Math.random() * countries.length)];
      
      // Weighted distribution
      const roleRand = Math.random();
      const role = roleRand < 0.75 ? 'User' : roles[Math.floor(Math.random() * roles.length)];
      
      const statusRand = Math.random();
      const status = statusRand < 0.75 ? 'Active' : statusRand < 0.90 ? 'Inactive' : 'Suspended';
      
      users.push({
        id: `USR-${String(userId).padStart(6, '0')}`,
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${userId}@company.com`,
        role,
        status,
        country,
        joinedAt: formatDate(new Date(currentDate))
      });
      
      userId++;
    }
    
    // Move to next day
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return users;
}

export const users: User[] = generateUsers();
export type { User };