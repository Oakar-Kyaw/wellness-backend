// import { PrismaClient, Role } from '@prisma/client';
// import { HashService } from './hash.service';

// const prisma = new PrismaClient();


// async function Seeding() {
//   const email: string = 'adminsupacart@gmail.com';
//   const password: string = "adminsupacart" 
//   const hashService = new HashService()
//   // Check if user exists
//   const existingUser = await prisma.user.findUnique({
//     where: { email },
//   });
 
//   if (!existingUser) {
//     const hashPassword: string = await hashService.hashPassword(password)
//     // Seed users                                                                                                   
//     await prisma.user.create({
//       data: {
//         email,
//         name: 'Admin User',                                                      
//         password: hashPassword,
//         role: Role.admin
//       },
//     });
//     console.log('Seeded admin user');
//   } else {
//     console.log('User already exists');
//   }
// }

// export default Seeding
