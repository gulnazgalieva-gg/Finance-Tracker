import "./../css/balance.css";

const Balance = (props) => {
    const { transactions } = props;

    const incomeTransaction = transactions.filter(
        ({ type }) => type === "income"
    );

    const sumIncomeTransactions = incomeTransaction.reduce(
        (sum, transaction) => transaction.amount + sum,
        0
    );

    const expenseTransaction = transactions.filter(
        ({ type }) => type === "expense"
    );

    const sumExpenseTransactions = expenseTransaction.reduce(
        (sum, transaction) => transaction.amount + sum,
        0
    );

    const balance = sumIncomeTransactions - sumExpenseTransactions;

    return (
        <section className="section">
            <div className="container">
                <div className="balance">
                    <div className="balance__card income-card">

                        <div className="balance__content">
                        <div className="balance__icon">
                            ↗
                        </div>
                            <p className="balance__label">
                                Доходы
                            </p>
                            <p className="balance__amount">
                                € {sumIncomeTransactions}
                            </p>
                        </div>
                        <div className="balance__decoration"></div>
                    </div>

                    <div className="balance__card expense-card">
                        <div className="balance__content">
                            <div className="balance__icon">
                            ↘
                            </div>
                            <p className="balance__label">
                                Расходы
                            </p>
                            <p className="balance__amount">
                                € {sumExpenseTransactions}
                            </p>
                        </div>
                        <div className="balance__decoration"></div>
                    </div>

                    <div className="balance__card balance-card">
                        <div className="balance__icon">
                            €
                        </div>

                        <div className="balance__content">
                            <p className="balance__label">
                                Баланс
                            </p>

                            <p className="balance__amount">
                                € {balance}
                            </p>
                        </div>
                        <div className="balance__decoration"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Balance;