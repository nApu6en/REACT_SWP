export default function Map() {
    const numbers = [1, 2, 3, 4, 5];

    return (
        <div>
            <h2>Map</h2>

            {numbers.map(number => (
                <p key={number}>{number * 2}</p>
            ))}
        </div>
    );
}