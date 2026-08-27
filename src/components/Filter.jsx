import "./../css/filter.css"

const Filter = (props) => {
    const{
        setIsFormOpen 
    }=props

    return (
        <div className="container">
            <div className="toolbar">
            <button
                className="toolbar__button"
                onClick={() => setIsFormOpen(true)}
            >
                + Добавить операцию
            </button>
            </div>
        </div>
    )
}

export default Filter