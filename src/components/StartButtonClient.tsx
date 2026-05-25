import { Play } from "lucide-react";
import { useGameStore } from "../store/useGameStore";

export default function StartButtonClient() {
	const setGameState = useGameStore((state) => state.setGameState);

	const handleStart = () => {
		let currentState = useGameStore.getState().gameState;
		console.log("Current game state:", currentState); // Debug log to check the current game state
		setGameState("PLAYING");
		console.log("Game started!"); // Debug log to confirm the button works

		// Que estado tiene el juego después de hacer clic en el botón
		currentState = useGameStore.getState().gameState;
		console.log("Current game state:", currentState); // Debug log to check the current game state
	};

	return (
		<button
			type="button"
			onClick={handleStart}
			className="relative group bg-neon-magenta hover:bg-neon-magenta/80 text-white font-bold py-5 px-14 rounded-lg overflow-hidden transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-neon-magenta/50"
			style={{ fontFamily: "'Orbitron', monospace" }}
		>
			<span className="absolute inset-0 w-full h-full">
				<span className="absolute inset-0 w-full h-full animate-ping bg-neon-magenta opacity-75 rounded-full"></span>
			</span>
			<span className="relative flex items-center gap-4 text-lg tracking-widest">
				<Play className="w-6 h-6 fill-current" />
				START MISSION
			</span>
			<span
				className="absolute inset-0 border-2 border-neon-magenta rounded-lg w-fit"
				style={{
					boxShadow:
						"0 0 20px rgba(255, 0, 255, 0.6), 0 0 40px rgba(255, 0, 255, 0.3)",
				}}
			></span>
		</button>
	);
}
