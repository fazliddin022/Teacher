import { teachers } from "@/data/teachers";
import Link from "next/link";

const TeacherSupportPage = () => {
  const supportTeachers = teachers.filter((t) => t.type === "support");

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-2">Yordamchi O&apos;qituvchilar</h1>
      <p className="text-gray-500 mb-6">Jami: {supportTeachers.length} ta o&apos;qituvchi</p>

      <div className="flex gap-4 mb-8">
        <Link
          href="/teacher/main"
          className="px-5 py-2 border border-black rounded-lg font-semibold hover:bg-black hover:text-white transition-colors"
        >
          Main
        </Link>
        <Link
          href="/teacher/support"
          className="px-5 py-2 bg-black text-white rounded-lg font-semibold"
        >
          Support
        </Link>
      </div>

      <div className="flex flex-wrap gap-4">
        {supportTeachers.map((teacher) => (
          <Link
            key={teacher.id}
            href={`/teacher/${teacher.id}`}
            className="w-72 p-5 border-2 border-black rounded-2xl hover:bg-black hover:text-white transition-colors"
          >
            <span className="text-sm font-bold opacity-50">#{teacher.id}</span>
            <h2 className="text-xl font-bold mt-1">{teacher.name}</h2>
            <p className="mt-1">{teacher.subject}</p>
            <span className="inline-block mt-3 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              Yordamchi
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TeacherSupportPage;
