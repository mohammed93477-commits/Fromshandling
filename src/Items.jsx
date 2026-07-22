const Items = (props) => {
    return (
        <div className="items">
            <h1>name:{props.name}</h1>
            <h2>Roll No: {props.rollNo}</h2>
            <h3>Branch: {props.branch}</h3>
            <h4>Section:{props.section} B</h4>
        </div>
    )
}

export default Items;