import TransactionItem from "./TransactionItem";
import "./../css/transactionList.css";

const TransactionList = (props) => {
    const {
        transactions,
        onDeleteTransaction,
        onEditTransaction
    } = props;

    const incomeTransactions = transactions.filter(
        (transaction) => transaction.type === "income"
    );

    const expenseTransactions = transactions.filter(
        (transaction) => transaction.type === "expense"
    );

    return (
        <div className="container">
            <div className="transaction-list">

                <section className="transaction-list__section">

                    <h2 className="transaction-list__title">
                        Доходы
                    </h2>

                    {incomeTransactions.map((transaction) => (
                        <TransactionItem
                            key={transaction.id}
                            transaction={transaction}
                            onDeleteTransaction={onDeleteTransaction}
                            onEditTransaction={onEditTransaction}
                        />
                    ))}

                </section>


                <section className="transaction-list__section">

                    <h2 className="transaction-list__title">
                        Расходы
                    </h2>

                    {expenseTransactions.map((transaction) => (
                        <TransactionItem
                            key={transaction.id}
                            transaction={transaction}
                            onDeleteTransaction={onDeleteTransaction}
                            onEditTransaction={onEditTransaction}
                        />
                    ))}

                </section>

            </div>
        </div>
    );
};

export default TransactionList;