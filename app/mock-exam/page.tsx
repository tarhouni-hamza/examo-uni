import { FeaturePage } from "@/components/feature-page";
import { MockTimer } from "@/components/mock-timer";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
export default async function MockExam() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  return (
    <FeaturePage
      title="Mock exam"
      description="Set aside uninterrupted time and practice with a timer. Build your exam from questions you've added to Examo."
    >
      <MockTimer minutes={45} />
      <div className="mt-5 max-w-xl rounded-2xl bg-brand-soft p-5 text-sm leading-6 text-brand-dark">
        For a meaningful mock exam, first create a question bank from your
        course material. This timer is a standalone practice aid; answer saving
        and full exam assembly are not yet connected.
      </div>
    </FeaturePage>
  );
}
