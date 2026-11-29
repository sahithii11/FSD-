function Student(props) {
    return (
        <div>
            <h2>Student Component</h2>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
        </div>
    );
}

export default Student;