import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    LineChart,
    Line
} from "recharts";

import "./../css/charts.css";

const Charts = ({ transactions }) => {

    // =========================
    // Доходы и расходы
    // =========================

    const income = transactions
        .filter((transaction) => transaction.type === "income")
        .reduce((sum, transaction) => sum + transaction.amount, 0);

    const expense = transactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((sum, transaction) => sum + transaction.amount, 0);

    const incomeExpenseData = [
        {
            name: "Доходы",
            value: income
        },
        {
            name: "Расходы",
            value: expense
        }
    ];


    // =========================
    // Расходы по категориям
    // =========================

    const expensesByCategory = transactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((result, transaction) => {

            const category = transaction.category;

            if (!result[category]) {
                result[category] = 0;
            }

            result[category] += transaction.amount;

            return result;

        }, {});


    const categoryData = Object.entries(expensesByCategory).map(
        ([name, value]) => ({
            name,
            value
        })
    );


    // =========================
    // Доходы и расходы по датам
    // =========================

    const dates = [...new Set(
        transactions.map((transaction) => transaction.date)
    )].sort();


    const dateData = dates.map((date) => {

        const incomeForDate = transactions
            .filter(
                (transaction) =>
                    transaction.date === date &&
                    transaction.type === "income"
            )
            .reduce(
                (sum, transaction) => sum + transaction.amount,
                0
            );


        const expenseForDate = transactions
            .filter(
                (transaction) =>
                    transaction.date === date &&
                    transaction.type === "expense"
            )
            .reduce(
                (sum, transaction) => sum + transaction.amount,
                0
            );


        return {
            date,
            income: incomeForDate,
            expense: expenseForDate
        };
    });


    return (
        <section className="section charts-section">
            <div className="container">

                <h2 className="charts-title">
                    Статистика
                </h2>


                <div className="charts-grid">

                    {/* Доходы / расходы */}

                    <div className="chart-card">

                        <h3 className="chart-card__title">
                            Доходы и расходы
                        </h3>

                        <div className="chart">

                            <ResponsiveContainer
                                width="100%"
                                height={300}
                            >
                                <PieChart>

                                    <Pie
                                        data={incomeExpenseData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={100}
                                        label
                                    >
                                        <Cell />
                                        <Cell />
                                    </Pie>

                                    <Tooltip />

                                    <Legend />

                                </PieChart>
                            </ResponsiveContainer>

                        </div>

                    </div>


                    {/* Расходы по категориям */}

                    <div className="chart-card">

                        <h3 className="chart-card__title">
                            Расходы по категориям
                        </h3>

                        <div className="chart">

                            <ResponsiveContainer
                                width="100%"
                                height={300}
                            >
                                <BarChart
                                    data={categoryData}
                                >

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                    />

                                    <XAxis dataKey="name" />

                                    <YAxis />

                                    <Tooltip />

                                    <Bar
                                        dataKey="value"
                                        name="Расходы"
                                    />

                                </BarChart>
                            </ResponsiveContainer>

                        </div>

                    </div>


                    {/* Динамика */}

                    <div className="chart-card chart-card--wide">

                        <h3 className="chart-card__title">
                            Доходы и расходы по датам
                        </h3>

                        <div className="chart">

                            <ResponsiveContainer
                                width="100%"
                                height={350}
                            >
                                <LineChart
                                    data={dateData}
                                >

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                    />

                                    <XAxis dataKey="date" />

                                    <YAxis />

                                    <Tooltip />

                                    <Legend />

                                    <Line
                                        type="monotone"
                                        dataKey="income"
                                        name="Доходы"
                                        strokeWidth={3}
                                    />

                                    <Line
                                        type="monotone"
                                        dataKey="expense"
                                        name="Расходы"
                                        strokeWidth={3}
                                    />

                                </LineChart>
                            </ResponsiveContainer>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default Charts;