function Statcard({ title, Svgicon, amount, category }) {

    return (
        <div className="statcard-box">

            <Svgicon size={28} />
            <h2>{title}</h2>

            <h3>₹ {amount}</h3>

            {category && <p>Category: {category}</p>}

        </div>
    )
}

export default Statcard