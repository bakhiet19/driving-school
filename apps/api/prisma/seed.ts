import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    // تنظيف بترتيب معاكس للاعتماد: الحجوزات أولاً، ثم الأوقات، ثم المستخدمين
    await prisma.booking.deleteMany();
    await prisma.availability.deleteMany();
    await prisma.user.deleteMany();

    const instructor = await prisma.user.create({
        data: {
            email: "instructor@test.com",
            passwordHash: "temp",
            name: "Instructor",
            role: Role.INSTRUCTOR,
        },
    });

    const student = await prisma.user.create({
        data: {
            email: "student@test.com",
            passwordHash: "temp",
            name: "Student",
            role: Role.STUDENT,
        },
    });

    const availability = await prisma.availability.create({
        data: {
            startsAt: new Date("2026-12-20T10:00:00Z"),
            endsAt: new Date("2026-12-20T11:00:00Z"),
            instructorId: instructor.id,
        },
    });

    console.log({ instructor, student, availability });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());