import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { MyStudents } from "@/components/tutors/my-students";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).students.title };
}

export default async function StudentsPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return <MyStudents lang={lang} t={dict.students} />;
}
