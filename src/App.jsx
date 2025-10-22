import { useState } from "react";

const App = () => {
    const size = 8;
    const [ministers, setMinisters] = useState([]);
    const [status, setStatus] = useState("playing");

    function isConflict(r1, c1, r2, c2) {
        return (
            r1 === r2 ||
            c1 === c2 ||
            Math.abs(r1 - r2) === Math.abs(c1 - c2)
        );
    }


    function handleClick(r, c) {
        if (status !== "playing") return;

        const newMinisters = [...ministers, { r, c }];
        console.log(newMinisters)
        for (let i = 0; i < newMinisters.length - 1; i++) {
            const m = newMinisters[i];
            if (isConflict(m.r, m.c, r, c)) {
                setStatus("lose");
                setMinisters(newMinisters);
                break;
            }
        }

        setMinisters(newMinisters);

        if (newMinisters.length === 8) {
            setStatus("win");
        }
    }

    function resetGame() {
        setMinisters([]);
        setStatus("playing");
    }
    return (
        <div className="flex flex-col items-center mt-10">
            <h1 className="text-2xl font-bold mb-4"> 8 QUEENS</h1>

            <div
                className="grid"
                style={{
                    gridTemplateColumns: `repeat(${size}, 50px)`,
                }}
            >
                {
                    Array.from({ length: size }).map((_, r) =>
                        Array.from({ length: size }).map((_, c) => {
                            const hasMinister = ministers.some((m) => m.r === r && m.c === c);
                            const dark = (r + c) % 2 === 1;
                            return (
                                <button
                                    key={`${r}-${c}`}

                                    onClick={() => { handleClick(r, c), console.log(`${r}-${c}`) }}
                                    className={`w-12 h-12 flex items-center justify-center text-xl 
                  ${dark ? "bg-gray-700" : "bg-gray-200"} 
                  hover:bg-green-300 transition`}
                                >
                                    {hasMinister && "Q"}

                                </button>
                            );
                        })
                    )}
            </div>

            <div className="mt-4">
                {status === "playing" && (
                    <p className="text-blue-600">put all queens in the borad</p>
                )}
                {status === "win" && (
                    <p className="text-green-600 font-bold"> you win</p>
                )}
                {status === "lose" && (
                    <p className="text-red-600 font-bold"> You Lose</p>
                )}
            </div>

            <button
                onClick={resetGame}
                className="mt-3 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
            >
                Restart
            </button>
        </div>
    );
}

export default App
