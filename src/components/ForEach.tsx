export default function ForEach() {
    const numbers = [1, 2, 3, 4, 5];
    const result: number[] = [];

    numbers.forEach(number => {
        result.push(number);
    });

    return (
        <div>
            <h2>ForEach</h2>
            <p>{result.join(", ")}</p>
        </div>
    );
}