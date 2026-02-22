"use client";

import { addExpense, getMonthIncomes } from "@/dataBaseFunctions/functions";
import { useEffect, useState } from "react";
import PopUp from "./components/PopUp";

export default function Home() {
  const [month, setMonth] = useState((new Date().getMonth()) + 1);
  const [showPopUp, setPopUp] = useState(false);
  const [type, setType] = useState<"income" | "expense">("expense");

  // useEffect(() => {
  //   addExpense({
  //     description: "Description",
  //     value: 100,
  //     date: new Date().getMonth(),
  //     type: "income",
  //     category: "Ganho",
  //     split: 1
  //   });
  // }, []);
  const [incomes, setIncomes] = useState<Array<{ description: string; value: number }>>([]);

  useEffect(() => {
    getMonthIncomes(month).then((data) => {
      const items = data;
      setIncomes(items);
      console.log(data);
    });
  }, [month]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <PopUp month={month} type={type} show={showPopUp} setShow={setPopUp} />
      <main className="flex min-h-screen w-full flex-col items-center py-22 px-20 bg-white dark:bg-black sm:items-start">
        <h1 className="text-4xl font-bold ">Gastos</h1>
        <section className="flex flex-row gap-4 py-10 justify-around w-full">
          <div className="flex flex-col gap-2 justify-center items-center">
            <h2 className="text-lg font-bold">Total na conta:</h2>
            <p className="text-2xl font-bold">{ }23432</p>
          </div>

          <div className="flex flex-col gap-2 justify-center items-center">
            <h2 className="text-lg font-bold">Total investido:</h2>
            <p className="text-2xl font-bold">{ }23432</p>
          </div>

          <div className="flex flex-col gap-2 justify-center items-center">
            <h2 className="text-lg font-bold">Patrimônio total:</h2>
            <p className="text-2xl font-bold">{ }23432</p>
          </div>
        </section>

        <div className="w-full h-[1px] bg-zinc-200"></div>

        <section className="py-10 w-full">
          <div className="flex flex-row w-full justify-between items-center">
            <div className="flex flex-row justify-center items-center gap-4">
              <button className="text-4xl font-bold duration-1200 hover:scale-105 hover:text-red-500" onClick={() => setType("expense")}>Expenses</button>
              <p className="text-2xl font-bold rotate-350"> and </p>
              <button className="text-4xl font-bold duration-1200 hover:scale-105 hover:text-green-500" onClick={() => setType("income")}>incomes</button>
            </div>
            <select name="mes" id="mes" value={month + 1} onChange={(e) => setMonth(Number(e.target.value))}>
              <option value={1}>January</option>
              <option value={2}>February</option>
              <option value={3}>March</option>
              <option value={4}>April</option>
              <option value={5}>May</option>
              <option value={6}>June</option>
              <option value={7}>July</option>
              <option value={8}>August</option>
              <option value={9}>September</option>
              <option value={10}>October</option>
              <option value={11}>November</option>
              <option value={12}>December</option>
            </select>
          </div>

          <div className="grid grid-cols-2">
            <div className="flex flex-col w-full justify-between col-span-1 p-4">
              {type === "income" && (
                <div className="flex flex-col w-full min-h-50 bg-white rounded-tr-2xl rounded-b-2xl">
                  <table>
                    <thead>
                      <tr className="h-min w-full py-2 bg-green-500 rounded-tr-2xl grid grid-cols-2">
                        <th className="flex justify-center items-center text-white text-lg font-bold border-r-1 border-white">Description</th>
                        <th className="flex justify-center items-center text-white text-lg font-bold">Valor</th>
                      </tr>
                    </thead>

                    <tbody>
                      {incomes.map((element, index) => {
                        return (
                          <tr key={index} className="h-min w-full text-black grid grid-cols-2">
                            <td className="flex border-y-1 border-r-1 border-black px-2">{element.description}</td>
                            <td className="grid grid-cols-2 border-y-1 border-black">
                              <div className="flex justify-center items-center">
                                <p className="text-lg">R$ {element.value}</p>
                              </div>
                              <div className="grid grid-rows-2 border-l-1 border-black">
                                <button className="flex justify-center items-center duration-400 hover:bg-orange-400 hover:text-white hover:cursor-pointer hover:scale-105">
                                  <span className="text-sm font-bold ">Editar</span>
                                </button>
                                <button className="flex justify-center items-center duration-400 hover:bg-red-800 hover:text-white hover:cursor-pointer hover:scale-105">
                                  <span className="text-sm font-bold">Excluir</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                      <div className="flex justify-center items-center">
                        <div className="flex justify-center items-center text-black duration-800 hover:scale-105 hover:bg-green-500 hover:rounded-md">
                          <button className="duration-1200 hover:scale-105 hover:text-white hover:cursor-pointer px-4 py-1 my-2">Add new income</button>
                        </div>
                      </div>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}