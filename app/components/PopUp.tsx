"use client";
import { DataType } from "@/dataBaseFunctions/functions";

export default function PopUp({ month, type, show, setShow }: { month: number, type: "income" | "expense", show: boolean, setShow: (show: boolean) => void }) {
    const data: DataType = {
        description: "no description",
        value: 0,
        date: month,
        category: "no category",
        split: 1
    }

    return show ? (
        <div className="w-full h-screen fixed absolute z-30 backdrop-blur-xl flex justify-center items-center">
            <div className="min-w-md min-h-50 bg-white rounded-lg px-6 py-4">
                <div className="w-full flex flex-row justify-between">
                    <h1 className="text-2xl font-bold text-black">{type === "income" ? "Add new income" : "Add new expense"}</h1>
                    <button className="h-min w-auto bg-red-500 text-white p-2 rounded-md hover:bg-red-600 hover:cursor-pointer hover:scale-105 duration-400 aspect-square" onClick={() => setShow(false)}>X</button>
                </div>
                <div className="flex flex-col gap-2 p-4">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="description" className="text-sm font-bold text-black">Description</label>
                        <input type="text" id="description" className="w-full p-2 rounded-md border border-gray-300 text-black" />
                    </div>

                    <div className="flex flex-row justify-between gap-2">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="value" className="text-sm font-bold text-black">Value</label>
                            <input type="number" id="value" className="w-full p-2 rounded-md border border-gray-300 text-black" />
                        </div>
                        {type === "expense" && (
                            <div className="flex flex-col gap-2">
                                <label htmlFor="split" className="text-sm font-bold text-black">Number of installments</label>
                                <input type="number" id="split" className="w-min p-2 rounded-md border border-gray-300 text-black" />
                            </div>
                        )}
                    </div>
                    <div className="flex justify-end items-end">
                        <button className="h-min bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 hover:cursor-pointer hover:scale-105 duration-400">Adicionar despesa</button>
                    </div>
                </div>
            </div>
        </div>
    ) : null;
}