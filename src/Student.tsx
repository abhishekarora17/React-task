function Student({name}: {name: string}) {
    return (
        <div>
            <h1>Student Component</h1>
            <p>Student Name {name}.</p>
        </div>
    );
}

export default Student;