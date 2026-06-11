import {useState} from "react";

function StateExercise() {
    const [counter, setCounter] = useState(0);
    return (
        <div>
            <div>current: {counter}</div>
            <button onClick={() => setCounter(counter + 1)}>increase</button>
            <button onClick={() => setCounter(counter - 1)}>decrease</button>
        </div>
    );
}

export default StateExercise;