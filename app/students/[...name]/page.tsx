import { students } from "@/data/students";
import Link from "next/link";

const SingleStudentPage = async ({
  params,
}: {
  params: Promise<{ name: string[] }>;
}) => {
  const { name } = await params;

  if (!name || name.length === 0) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-500">Talaba topilmadi!</h1>
      </div>
    );
  }

  const slugName = name.join("-").toLowerCase();

  const student = students.find(
    (s) => s.name.replace(/\s+/g, "-").toLowerCase() === slugName
  );

  if (!student) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-500">Talaba topilmadi!</h1>
        <Link href="/students" className="mt-4 inline-block underline">
          Orqaga qaytish
        </Link>
      </div>
    );
  }

  return (
    <div className="p-8">
      <Link
        href="/students"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-black mb-6 transition-colors"
      >
        ← Orqaga
      </Link>

      <div className="max-w-md border-2 border-black rounded-2xl p-8">
        <span className="text-sm font-bold opacity-40">#{student.id}</span>
        <h1 className="text-3xl font-bold mt-2">{student.name}</h1>
        <p className="text-gray-600 text-lg mt-2">Sinf: {student.grade}</p>

        <div className="mt-6 pt-6 border-t border-gray-200">
          {student.hasDebt ? (
            <div className="flex flex-col gap-2">
              <span className="px-4 py-2 rounded-full text-sm font-semibold bg-red-100 text-red-700 inline-block w-fit">
                Qarzi bor
              </span>
              <p className="text-red-600 font-bold text-xl">
                {student.debtAmount?.toLocaleString()} so&apos;m
              </p>
            </div>
          ) : (
            <span className="px-4 py-2 rounded-full text-sm font-semibold bg-green-100 text-green-800 inline-block">
              Qarzi yo&apos;q
            </span>
          )}
        </div>

        <div className="mt-4 text-sm text-gray-400">
          URL slug: /students/{name.join("/")}
        </div>
      </div>
    </div>
  );
};

export default SingleStudentPage;
