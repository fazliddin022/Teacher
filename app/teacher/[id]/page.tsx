import { teachers } from "@/data/teachers";
import Link from "next/link";

const SingleTeacherPage = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  const teacher = teachers.find((t) => t.id === Number(id));

  if (!teacher) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-500">O&apos;qituvchi topilmadi!</h1>
        <Link href="/teacher/main" className="mt-4 inline-block underline">
          Orqaga qaytish
        </Link>
      </div>
    );
  }

  return (
    <div className="p-8">
      <Link
        href={`/teacher/${teacher.type}`}
        className="inline-flex items-center gap-2 text-gray-500 hover:text-black mb-6 transition-colors"
      >
        ← Orqaga
      </Link>

      <div className="max-w-md border-2 border-black rounded-2xl p-8">
        <span className="text-sm font-bold opacity-40">#{teacher.id}</span>
        <h1 className="text-3xl font-bold mt-2">{teacher.name}</h1>
        <p className="text-gray-600 text-lg mt-2">{teacher.subject}</p>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <span
            className={`px-4 py-2 rounded-full text-sm font-semibold ${
              teacher.type === "main"
                ? "bg-blue-100 text-blue-800"
                : "bg-green-100 text-green-800"
            }`}
          >
            {teacher.type === "main" ? "Asosiy o'qituvchi" : "Yordamchi o'qituvchi"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SingleTeacherPage;
