"use client";
import { students } from "@/data/students";
import { addDebtor } from "@/store/debtSlice";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store";
import { StudentType } from "@/@types";
import { useRouter } from "next/navigation";

const StudentsPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const handleDebtClick = (
    e: React.MouseEvent,
    student: StudentType
  ) => {
    e.preventDefault();
    dispatch(addDebtor(student));
    router.push("/debt");
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-2">Talabalar</h1>
      <p className="text-gray-500 mb-6">
        Jami: {students.length} ta talaba
      </p>

      <div className="flex flex-wrap gap-4">
        {students.map((student) => (
          <div
            key={student.id}
            className="w-72 p-5 border-2 border-black rounded-2xl"
          >
            <span className="text-sm font-bold opacity-40">#{student.id}</span>
            <h2 className="text-xl font-bold mt-1">{student.name}</h2>
            <p className="text-gray-500 mt-1">Sinf: {student.grade}</p>

            {student.hasDebt && (
              <p className="text-red-500 font-semibold mt-1">
                Qarzi: {student.debtAmount?.toLocaleString()} so&apos;m
              </p>
            )}

            <div className="flex gap-2 mt-4">
              <Link
                href={`/students/${student.name.replace(/\s+/g, "-").toLowerCase()}`}
                className="flex-1 text-center px-3 py-2 border border-black rounded-lg text-sm font-medium hover:bg-black hover:text-white transition-colors"
              >
                Ko&apos;rish
              </Link>

              {student.hasDebt && (
                <button
                  onClick={(e) => handleDebtClick(e, student)}
                  className="flex-1 px-3 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
                >
                  Qarzga qo&apos;sh
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentsPage;
