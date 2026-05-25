import { useGameStore } from "../store/useGameStore";
import GameContainer from "./Game/GameContainer";

export default function GameSectionClient() {
	const gameState = useGameStore((state) => state.gameState);
	const score = useGameStore((state) => state.score);
	const deaths = useGameStore((state) => state.deaths);

	if (gameState !== "PLAYING") {
		console.log("Game is not in PLAYING state. Current state:", gameState); // Debug log to check the current game state
		return null;
	}

	return (
		<div className="mt-8 w-full max-w-4xl">
			<div
				className="flex justify-between items-center mb-4 text-neon-cyan"
				style={{ fontFamily: "'Orbitron', monospace" }}
			>
				<div>
					SCORE: <span className="font-bold text-2xl">{score}</span>
				</div>
				<div>
					DEATHS:{" "}
					<span className="font-bold text-2xl text-acid-green">{deaths}</span>
				</div>
			</div>
			<GameContainer width={800} height={600} />
		</div>
	);
}
