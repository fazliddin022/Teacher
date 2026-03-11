"use client";
import { RootState } from "@/store";
import { removeDebtor } from "@/store/debtSlice";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "@/store";

const DebtPage = () => {
  const debtors = useSelector((state: RootState) => state.debt.debtors);
  const dispatch = useDispatch<AppDispatch>();

  const totalDebt = debtors.reduce((sum, s) => sum + (s.debtAmount || 0), 0);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-2">Qarzdor Talabalar</h1>
      <p className="text-gray-500 mb-6">
        Redux Toolkit orqali saqlangan ma&apos;lumotlar
      </p>

      {debtors.length === 0 ? (
        <div className="max-w-md p-8 border-2 border-dashed border-gray-300 rounded-2xl text-center">
          <p className="text-gray-400 text-lg mb-4">
            Hozircha qarzdorlar ro&apos;yxati bo&apos;sh
          </p>
          <Link
            href="/students"
            className="px-5 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
          >
            Talabalar sahifasiga o&apos;tish
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl inline-block">
            <p className="text-red-700 font-semibold text-lg">
              Jami qarz: {totalDebt.toLocaleString()} so&apos;m
            </p>
            <p className="text-red-500 text-sm">{debtors.length} ta talaba</p>
          </div>

          <div className="flex flex-wrap gap-4">
            {debtors.map((student) => (
              <div
                key={student.id}
                className="w-72 p-5 border-2 border-red-300 rounded-2xl bg-red-50"
              >
                <span className="text-sm font-bold opacity-40">#{student.id}</span>
                <h2 className="text-xl font-bold mt-1">{student.name}</h2>
                <p className="text-gray-500 mt-1">Sinf: {student.grade}</p>
                <p className="text-red-600 font-bold text-lg mt-1">
                  {student.debtAmount?.toLocaleString()} so&apos;m
                </p>

                <button
                  onClick={() => dispatch(removeDebtor(student.id))}
                  className="mt-4 w-full px-3 py-2 border border-red-400 text-red-600 rounded-lg text-sm font-medium hover:bg-red-500 hover:text-white transition-colors"
                >
                  Ro&apos;yxatdan o&apos;chirish
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default DebtPage;
