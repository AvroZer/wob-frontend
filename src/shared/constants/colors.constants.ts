export const BASE_COLORS = [
	{
		name: "blue",
		color: "0.546 0.245 262.881",
	},
	{
		name: "lime",
		color: "0.648 0.2 131.684",
	},
	{
		name: "emerald",
		color: "0.596 0.145 163.225",
	},
	{
		name: "red",
		color: "0.62 0.2 30",
	},
	{
		name: "purple",
		color: "0.5 0.2 300",
	},
	{
		name: "pink",
		color: "0.592 0.249 0.584",
	},
	{
		name: "orange",
		color: "0.7 0.2 50",
	},
] as const;

export type TypeBaseColor = (typeof BASE_COLORS)[number]["name"];
