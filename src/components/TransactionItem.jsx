import "./../css/transactionItem.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faPen } from "@fortawesome/free-solid-svg-icons";

const TransactionItem = (props) =>{
    const {
        transaction,
         onDeleteTransaction,
         onEditTransaction
    } = props

    const handleDelite = () =>{ 
        onDeleteTransaction(transaction.id)};

    const handleEdit =  () =>{
        onEditTransaction(transaction.id)
    }
    return (
        <article className={`transaction-item ${
        transaction.type === "income"
            ? "transaction-item--income"
            : "transaction-item--expense"
    }`}>
            <div className="transaction-item__info">
                <h3> {transaction.title}</h3>
                <p>{transaction.category} · {transaction.date}</p>
            </div>
                <div className="transaction-item__amount">
                <p> {transaction.type === 'income' ?  `+ ${transaction.amount} руб.`: `- ${transaction.amount} руб.`}</p>
            </div>
            <button 
            className={`button transaction-button 
                ${transaction.type === "income" 
                    ? "transaction-button-income"
                    : "transaction-button-expense"
                }`}
            onClick={handleDelite}
            >
            <FontAwesomeIcon icon={faTrash} />
            </button>
            <button 
            className={`button transaction-button 
                ${transaction.type === "income" 
                    ? "transaction-button-income"
                    : "transaction-button-expense"
                }`}
            onClick={handleEdit} >
                <FontAwesomeIcon icon={faPen} />
            </button>
        </article>
    )
}

export default TransactionItem