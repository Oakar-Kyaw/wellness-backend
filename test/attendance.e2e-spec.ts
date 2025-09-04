// import { Test, TestingModule } from '@nestjs/testing';
// import { INestApplication } from '@nestjs/common';
// import request from 'supertest';
// import { AppModule } from '../src/app.module';
// // import { AttendancesService } from 'src/attendances/attendances.service';
// // import { PrismaService } from 'src/shared/prisma/prisma.service';
// const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NCwibmFtZSI6IkFkbWluIiwiZW1haWwiOiJhZG1pbkBnbWFpbC5jb20iLCJwaG9uZSI6IjU1NS01NTUtNTU1NSIsImlhdCI6MTc1NTQ5NDMxOH0.vjtoTWJiE0z0kFBeX1KIktWO9k3r9NLFHB7Mt1oRrRc"
// let id;
// describe('Attendances API (e2e)', () => {
//   let app: INestApplication;
//   beforeAll(async () => {
//     const moduleFixture: TestingModule = await Test.createTestingModule({
//       imports: [AppModule],
//       //providers: [PrismaService]
//     }).compile();

//     app = moduleFixture.createNestApplication();
//     await app.init();
//   });

//   afterAll(async () => {
//     await app.close();
//   });

//    it('/api/v1/attendances (POST) → should create attendance', async () => {
//     const newAttendance = {
//       userId: 1,
//       date: new Date('2025-08-17').toISOString(),
//       checkIn: '09:00:00',
//       checkOut: '18:00:00',
//       status: 'PRESENT',
//     };

//     const res = await request(app.getHttpServer())
//       .post('/api/v1/attendances')
//       .set('Authorization', `Bearer ${token}`)
//       .send(newAttendance)
//       .expect(201);
//     id = res.body.data.id
//     expect(res.body).toEqual(
//       expect.objectContaining({
//         success: true,
//         message: 'CREATED_ATTENDANCE',
//         data: expect.objectContaining({
//           ...newAttendance,
//           id: expect.any(Number),
//           createdAt: expect.any(String),
//           updatedAt: expect.any(String),
//           isDeleted: expect.any(Boolean),
//           user: expect.objectContaining({
//             id: expect.any(Number),
//             email: expect.any(String),
//             name: expect.any(String),
//             phone: expect.any(String),
//             role: expect.stringMatching(/ADMIN|USER|TRAINER/),
//           }),
//         }),
//       }),
//     );
//   });

//   it('/api/v1/attendances (GET) → should return list of attendances', async () => {
//     const res = await request(app.getHttpServer())
//       .get('/api/v1/attendances')
//       .set("Authorization", `Bearer ${token}`)
//       .expect(200);

//     expect(res.body).toHaveProperty('success', true);
//     expect(res.body).toHaveProperty('message', 'LIST_OF_ATTENDANCES');
//     expect(Array.isArray(res.body.data)).toBe(true);

//     if (res.body.data.length > 0) {
//       expect(res.body.data[0]).toEqual(
//         expect.objectContaining({
//           id: expect.any(Number),
//           userId: expect.any(Number),
//           date: expect.any(String),
//           checkIn: expect.any(String),
//           checkOut: expect.any(String),
//           status: expect.any(String),
//           createdAt: expect.any(String),
//           updatedAt: expect.any(String),
//           isDeleted: expect.any(Boolean),
//           user: expect.objectContaining({
//             id: expect.any(Number),
//             email: expect.any(String),
//             name: expect.any(String),
//             phone: expect.any(String),
//             role: expect.any(String),
//           }),
//         }),
//       );
//     }
//   });

//   it('/api/v1/attendances/:id (GET) → should return single attendance', async () => {
//     //const id = 3
//     const res = await request(app.getHttpServer())
//       .get(`/api/v1/attendances/${id}`)
//       .set("Authorization", `Bearer ${token}`)
//       .expect(200);

//     expect(res.body).toHaveProperty('success', true);
//     expect(res.body).toHaveProperty('message', 'ATTENDANCE_BY_ID');
//     expect(res.body.data).toEqual(
//     expect.objectContaining({
//       id: expect.any(Number),
//       userId: expect.any(Number),
//       date: expect.any(String),
//       checkIn: expect.any(String),
//       checkOut: expect.any(String),
//       status: expect.stringMatching(/ABSENT|EXCUSED|LATE|PRESENT/),
//       createdAt: expect.any(String),
//       updatedAt: expect.any(String),
//       isDeleted: expect.any(Boolean),
//       user: expect.objectContaining({
//         id: expect.any(Number),
//         email: expect.any(String),
//         name: expect.any(String),
//         phone: expect.any(String),
//         role: expect.stringMatching(/ADMIN|USER|TRAINER/),
//       }),
//     })
//   );

//   });

//   it('/api/v1/attendances/:id (PATCH) → should update attendance', async () => {
//     const updatePayload = { status: 'LATE', checkOut: "13:00:00" };

//     const res = await request(app.getHttpServer())
//       .patch(`/api/v1/attendances/${id}`)
//       .set("Authorization", `Bearer ${token}`)
//       .send(updatePayload)
//       .expect(200);

//     expect(res.body).toHaveProperty('success', true);
//     expect(res.body).toHaveProperty('message', 'UPDATED_ATTENDANCE');
//     expect(res.body.data).toHaveProperty('status', 'LATE');
//     expect(res.body).toEqual(
//       expect.objectContaining({
//         success: true,
//         message: 'UPDATED_ATTENDANCE',
//         data: expect.objectContaining({
//           id: id,
//           status: 'LATE',
//           userId: expect.any(Number),
//           date: expect.any(String),
//           checkIn: expect.any(String),
//           checkOut: expect.any(String),
//           createdAt: expect.any(String),
//           updatedAt: expect.any(String),
//           isDeleted: expect.any(Boolean),
//           user: expect.objectContaining({
//             id: expect.any(Number),
//             email: expect.any(String),
//             name: expect.any(String),
//             phone: expect.any(String),
//             role: expect.stringMatching(/ADMIN|USER|TRAINER/),
//           }),
//         }),
//       }),
//     );
//   });

//  it('DELETE /api/v1/attendances/:id → should soft delete attendance', async () => {
//   const res = await request(app.getHttpServer())
//     .delete(`/api/v1/attendances/${id}`)
//     .set("Authorization", `Bearer ${token}`)
//     .expect(200);

//   expect(res.body).toEqual(
//     expect.objectContaining({
//       success: true,
//       message: "DELETED_ATTENDANCE",
//       data: expect.objectContaining({
//         id: id,
//         isDeleted: true,
//         status: "LATE", // or use expect.stringMatching(/ABSENT|EXCUSED|LATE|PRESENT/) if dynamic
//         checkIn: expect.any(String),
//         checkOut: expect.any(String),
//         date: expect.any(String),
//         createdAt: expect.any(String),
//         updatedAt: expect.any(String),
//         userId: expect.any(Number)
//       }),
//     }),
//   );
// });
// });
