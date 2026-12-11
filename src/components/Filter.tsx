export default function Filter() {
    const numbers = [1, 2, 3, 4, 5];

    const result = numbers.filter(number => number > 3);

    return (
        <div>
            <h2>Filter</h2>
            <p>{result.join(", ")}</p>
        </div>
    );
}