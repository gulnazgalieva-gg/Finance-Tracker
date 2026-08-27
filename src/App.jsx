import { useState } from "react";

import Header from "./components/Header";
import Filter from "./components/Filter";
import Balance from "./components/Balance";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";

const App = () => {
    const [transactions, setTransactions] = useState([
        {
            id: 1,
            title: "Зарплата",
            amount: 2500,
            type: "income",
            category: "Работа",
            date: "2026-08-10"
        },
        {
            id: 2,
            title: "Покупка продуктов",
            amount: 200,
            type: "expense",
            category: "Покупка продуктов",
            date: "2026-08-10"
        },
        {
            id: 3,
            title: "Оплата комуналки",
            amount: 50,
            type: "expense",
            category: "Оплата комуналки",
            date: "2026-08-15"
        },
        {
            id: 4,
            title: "Фриланс",
            amount: 2000,
            type: "income",
            category: "Работа",
            date: "2026-08-10"
        }
    ]);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const [editingTransaction, setEditingTransaction] = useState(null)


    const handleDeliteTransaction = (id) => {
        setTransactions((prevTransactions) =>
            prevTransactions.filter(
                (transaction) => transaction.id !== id))
    }
     const handleEditTransaction = (id) => {
        const transactionToEdit = transactions.find((transaction)=>transaction.id === id);
        setEditingTransaction(transactionToEdit);
    }

    return (
        <>
            <Header />
            <Filter 
                setIsFormOpen={setIsFormOpen} 
            />
            <TransactionForm 
                setTransactions={setTransactions}
                setEditingTransaction={setEditingTransaction}
                editingTransaction={editingTransaction}
                isFormOpen={isFormOpen}
                setIsFormOpen={setIsFormOpen}
            />

            <Balance
                transactions={transactions}
            />

            <TransactionList
                transactions = {transactions}
                onDeleteTransaction = {handleDeliteTransaction}
                onEditTransaction = {handleEditTransaction}
            />
            <Charts
    transactions={transactions}
/>
        </>
    );
};

export default App;

