import { initializeApp } from "firebase/app";
import { getDatabase, get, ref, push } from "firebase/database";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export type DataType = {
    description: string;
    value: number;
    date: number;
    category: string;
    split: number;
}

const dataExemple: DataType = {
    description: "Descricao",
    value: 1340,
    date: new Date().getMonth()+1,
    category: "Ganho",
    split: 1
}

export function getMonthExpenses(month: number) {
    return get(ref(db, `expenses/${month}`));
}

export function getAllExpenses() {
    return get(ref(db, `expenses`));
}

export async function getMonthIncomes(month: number) {
    const data = await get(ref(db, `incomes/${month}`));
    const items: any[] = [];
    data.forEach((element) => {
        items.push(element.val());
    });
    console.log(items);
    return items;
}

export function getAllIncomes() {
    return get(ref(db, `incomes`));
}

export function addExpense(data: DataType) {
    return push(ref(db, `expenses/${data.date}`), data);
}

export function addIncome(data: DataType) {
    return push(ref(db, `incomes/${data.date}`), data);
}

