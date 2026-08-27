import { useEffect, useState } from "react";
import "./../css/transactionForm.css";

const TransactionForm = ({
    setTransactions,
    setEditingTransaction,
    editingTransaction,
    isFormOpen,
    setIsFormOpen
}) => {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("income");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");

    useEffect(() => {
        if (editingTransaction) {
            setTitle(editingTransaction.title);
            setAmount(editingTransaction.amount);
            setType(editingTransaction.type);
            setCategory(editingTransaction.category);
            setDate(editingTransaction.date);

            setIsFormOpen(true);
        }
    }, [editingTransaction, setIsFormOpen]);

    const resetForm = () => {
        setTitle("");
        setAmount("");
        setType("income");
        setCategory("");
        setDate("");

        setEditingTransaction(null);
        setIsFormOpen(false);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (editingTransaction) {
            setTransactions((prevTransactions) =>
                prevTransactions.map((transaction) => {
                    if (transaction.id === editingTransaction.id) {
                        return {
                            ...transaction,
                            title: title,
                            amount: Number(amount),
                            type: type,
                            category: category,
                            date: date
                        };
                    }

                    return transaction;
                })
            );
        } else {
            const newTransaction = {
                id: Date.now(),
                title: title,
                amount: Number(amount),
                type: type,
                category: category,
                date: date
            };

            setTransactions((prevTransactions) => [
                ...prevTransactions,
                newTransaction
            ]);
        }

        resetForm();
    };

    const handleCancel = () => {
        resetForm();
    };

    if (!isFormOpen) {
        return null;
    }

    return (
        <section className="section">
            <div className="container">
                <div className="transaction-form">

                    <div className="transaction-form__header">
                        <h2>
                            {editingTransaction
                                ? "Редактирование операции"
                                : "Новая операция"}
                        </h2>
                    </div>

                    <form
                        className="transaction-form__form"
                        onSubmit={handleSubmit}
                    >
                        <div className="transaction-form__field">
                            <label className="transaction-form__label">
                                Название
                            </label>

                            <input
                                type="text"
                                placeholder="Название операции"
                                value={title}
                                onChange={(event) =>
                                    setTitle(event.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="transaction-form__field">
                            <label className="transaction-form__label">
                                Сумма
                            </label>

                            <input
                                type="number"
                                placeholder="Сумма"
                                value={amount}
                                onChange={(event) =>
                                    setAmount(event.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="transaction-form__field">
                            <label className="transaction-form__label">
                                Тип операции
                            </label>

                            <select
                                value={type}
                                onChange={(event) =>
                                    setType(event.target.value)
                                }
                            >
                                <option value="income">
                                    Доход
                                </option>

                                <option value="expense">
                                    Расход
                                </option>
                            </select>
                        </div>

                        <div className="transaction-form__field">
                            <label className="transaction-form__label">
                                Категория
                            </label>

                            <input
                                type="text"
                                placeholder="Категория"
                                value={category}
                                onChange={(event) =>
                                    setCategory(event.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="transaction-form__field">
                            <label className="transaction-form__label">
                                Дата
                            </label>

                            <input
                                type="date"
                                value={date}
                                onChange={(event) =>
                                    setDate(event.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="transaction-form__actions">
                            <button
                                className="transaction-form__button"
                                type="submit"
                            >
                                {editingTransaction
                                    ? "Сохранить изменения"
                                    : "Добавить операцию"}
                            </button>

                            <button
                                type="button"
                                className="transaction-form__button transaction-form__button--cancel"
                                onClick={handleCancel}
                            >
                                Отмена
                            </button>
                        </div>
                    </form>

                </div>
            </div>
        </section>
    );
};

export default TransactionForm;