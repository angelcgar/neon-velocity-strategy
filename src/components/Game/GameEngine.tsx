import Phaser from "phaser";

import { useEffect, useRef } from "react";

interface GameEngineProps {
	width?: number;
	height?: number;
}

export default function GameEngine({
	width = 800,
	height = 600,
}: GameEngineProps) {
	const gameRef = useRef<Phaser.Game | null>(null);

	useEffect(() => {
		const config: Phaser.Types.Core.GameConfig = {
			type: Phaser.AUTO,
			width,
			height,
			parent: "phaser-game",
			scene: {
				preload() {},
				create() {
					const rectangle = this.add.rectangle(400, 300, 100, 100, 0x00f5ff);
					let velocityX = 5;
					let velocityY = 3;

					this.input.on("pointerdown", () => {
						velocityX = -velocityX;
						velocityY = -velocityY;
					});

					this.physics.add.existing(rectangle, true);

					this.update = () => {
						const x = rectangle.x + velocityX;
						const y = rectangle.y + velocityY;

						if (x <= 50 || x >= width - 50) {
							velocityX = -velocityX;
						}

						if (y <= 50 || y >= height - 50) {
							velocityY = -velocityY;
						}

						rectangle.setPosition(x, y);
					};
				},
				update() {
					if (this.update) {
						console.log("Updating game...");
						this.update();
					}
				},
			},
			physics: {
				default: "arcade",
				arcade: {
					debug: false,
				},
			},
		};

		gameRef.current = new Phaser.Game(config);

		return () => {
			if (gameRef.current) {
				gameRef.current.destroy(true);
				gameRef.current = null;
			}
		};
	}, [width, height]);

	return (
		<div
			id="phaser-game"
			style={{
				margin: "0 auto",
				display: "block",
				background: "#0B0B0B",
				border: "2px solid #00F5FF",
				borderRadius: "8px",
			}}
		/>
	);
}
