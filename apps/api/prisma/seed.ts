import { PrismaClient, Role, BookingStatus } from "@prisma/client";
import { hashPassword } from "../src/lib/password";
const prisma = new PrismaClient();

async function main() {
    // تصفير الجداول وإعادة الـ ids لـ 1 (حتى تضل الروابط ثابتة)
    await prisma.$executeRawUnsafe(
        `TRUNCATE "Booking", "Availability", "User" RESTART IDENTITY CASCADE`
    );

    const passwordHash = await hashPassword("12345678");

    // المستخدمين: الترتيب بيحدد الـ id (1 إلى 5)
    await prisma.user.createMany({
        data: [
            { email: "admin@test.com", name: "Admin", role: Role.ADMIN, passwordHash },
            { email: "student@test.com", name: "Student", role: Role.STUDENT, passwordHash },
            { email: "instructor@test.com", name: "Instructor", role: Role.INSTRUCTOR, passwordHash },
            { email: "instructor2@test.com", name: "Instructor 2", role: Role.INSTRUCTOR, passwordHash },
            { email: "student2@test.com", name: "Student 2", role: Role.STUDENT, passwordHash },
        ],
    });

    // المواعيد: الأوقات بـ UTC (Z)
    await prisma.availability.createMany({
        data: [
            { instructorId: 3, startsAt: new Date("2026-12-22T10:00:00Z"), endsAt: new Date("2026-12-22T11:00:00Z") }, // 1
            { instructorId: 3, startsAt: new Date("2026-12-22T11:00:00Z"), endsAt: new Date("2026-12-22T12:00:00Z") }, // 2
            { instructorId: 3, startsAt: new Date("2026-12-23T10:00:00Z"), endsAt: new Date("2026-12-23T11:00:00Z") }, // 3
            { instructorId: 4, startsAt: new Date("2026-12-22T10:00:00Z"), endsAt: new Date("2026-12-22T11:00:00Z") }, // 4
            { instructorId: 4, startsAt: new Date("2026-12-23T14:00:00Z"), endsAt: new Date("2026-12-23T15:00:00Z") }, // 5
            { instructorId: 3, startsAt: new Date("2026-12-29T10:00:00Z"), endsAt: new Date("2026-12-29T11:00:00Z") }, // 6
        ],
    });

    // الحجوزات
    await prisma.booking.createMany({
        data: [
            { studentId: 2, availabilityId: 1, status: BookingStatus.CONFIRMED },
            { studentId: 5, availabilityId: 2, status: BookingStatus.CANCELED },
            { studentId: 2, availabilityId: 2, status: BookingStatus.CONFIRMED }, // نفس الموعد بعد إلغاء الأول
            { studentId: 5, availabilityId: 4, status: BookingStatus.CONFIRMED },
        ],
    });

    console.log("Seed done");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());