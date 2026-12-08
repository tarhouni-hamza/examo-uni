import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";
const prisma = new PrismaClient();
async function main() {
  const email = "demo@examo.local";
  const passwordHash = await hash("ExamoDemo2026!", 12);
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "Examo Demo Student",
      passwordHash,
      profile: {
        create: {
          major: "ENGINEERING",
          language: "en",
          academicYear: "1st year",
          dailyStudyMinutes: 120,
        },
      },
    },
  });
  const subject = await prisma.subject.upsert({
    where: { id: "d5a89cc4-61f4-4b51-a5cb-2f7eebc69a01" },
    update: {},
    create: {
      id: "d5a89cc4-61f4-4b51-a5cb-2f7eebc69a01",
      userId: user.id,
      name: "Sample Mathematics",
      weight: 1.5,
    },
  });
  const chapter = await prisma.chapter.upsert({
    where: { id: "d5a89cc4-61f4-4b51-a5cb-2f7eebc69a02" },
    update: {},
    create: {
      id: "d5a89cc4-61f4-4b51-a5cb-2f7eebc69a02",
      subjectId: subject.id,
      title: "Linear algebra foundations",
      difficulty: 3,
      estimatedMinutes: 90,
    },
  });
  const topic = await prisma.topic.upsert({
    where: { id: "d5a89cc4-61f4-4b51-a5cb-2f7eebc69a03" },
    update: {},
    create: {
      id: "d5a89cc4-61f4-4b51-a5cb-2f7eebc69a03",
      chapterId: chapter.id,
      title: "Vectors and matrices",
      mastery: 35,
    },
  });
  const question = await prisma.question.upsert({
    where: { id: "d5a89cc4-61f4-4b51-a5cb-2f7eebc69a04" },
    update: {},
    create: {
      id: "d5a89cc4-61f4-4b51-a5cb-2f7eebc69a04",
      userId: user.id,
      subjectId: subject.id,
      topicId: topic.id,
      type: "MCQ",
      prompt:
        "Which operation is defined for two matrices of the same dimensions?",
      explanation:
        "Matrix addition is defined when both matrices have matching dimensions.",
      options: {
        create: [
          { text: "Addition", isCorrect: true, order: 0 },
          { text: "Matrix multiplication", isCorrect: false, order: 1 },
          { text: "Determinant", isCorrect: false, order: 2 },
          { text: "Inverse", isCorrect: false, order: 3 },
        ],
      },
    },
  });
  await prisma.flashcard.upsert({
    where: { id: "d5a89cc4-61f4-4b51-a5cb-2f7eebc69a05" },
    update: {},
    create: {
      id: "d5a89cc4-61f4-4b51-a5cb-2f7eebc69a05",
      userId: user.id,
      subjectId: subject.id,
      front: "What does the identity matrix do under multiplication?",
      back: "It leaves a compatible matrix unchanged: AI = IA = A.",
    },
  });
  await prisma.flashcard.upsert({
    where: { id: "d5a89cc4-61f4-4b51-a5cb-2f7eebc69a06" },
    update: {},
    create: {
      id: "d5a89cc4-61f4-4b51-a5cb-2f7eebc69a06",
      userId: user.id,
      subjectId: subject.id,
      front: "When can two matrices be added?",
      back: "When they have the same number of rows and columns.",
    },
  });
  console.log({
    user: user.email,
    subject: subject.name,
    question: question.id,
  });
}
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
