import { useState, type SyntheticEvent } from 'react'
import "./Test.css"

export default function Test() {
	const [names, setNames] = useState(["Aaditya", "Amadeus", "Faizaan", "Kshitij", "Kyle", "Roshan", "Tejas", "Ya-Wei"]);
	const [currIdx, setCurrIdx] = useState(0);
	const [newName, setNewName] = useState("");

	const colours = ["Undecided", "Solids", "Stripes"];
	const [team1Colour, setTeam1Colour] = useState(colours[0]);
	const [team2Colour, setTeam2Colour] = useState(colours[0]);

	const addName = (e: SyntheticEvent<HTMLFormElement>) => {
		e.preventDefault();
		const name = newName.trim();
		if (!name) return;

		setNames([...names, name]);
		setNewName("");
	}

	const listItems = names.map(person =>
		<li key={`${person}-${Math.floor(Date.now() / 1000)}`}>
			<p>{person}</p>
		</li>
	);

	const team1 = listItems.filter((_, idx) => idx % 2 === 0);
	const team2 = listItems.filter((_, idx) => idx % 2 === 1);

	const onChangeDropdown =
    (setColour: React.Dispatch<React.SetStateAction<string>>,
		setOppositeColour: React.Dispatch<React.SetStateAction<string>>) =>
    (e: React.ChangeEvent<HTMLSelectElement>) => {
		setColour(e.target.value);
        switch (e.target.value) {
            case "Undecided":
                setOppositeColour("Undecided");
                break;

            case "Solids":
                setOppositeColour("Stripes");
                break;

            case "Stripes":
                setOppositeColour("Solids");
                break;
        }
    };

	const colourOptions = colours.map((colour) =>
		<option key={colour}>{colour}</option>
	);

	return (
		<>
			<h1>It is {names[currIdx]}'s turn.</h1>

			<input type="button" value="Next player"
			onClick={(_) => setCurrIdx((currIdx + 1) % names.length)} />

			<form onSubmit={addName}>
				<input type="text" id="nameTextBox" value={newName}
				 onChange={(e) => setNewName(e.currentTarget.value)} />
				<button type='submit'>Add name</button>
			</form>

			<div className="container">
				<div className="column">
					<select id="team1-dropdown" value={team1Colour}
					onChange={onChangeDropdown(setTeam1Colour, setTeam2Colour)}>
						{colourOptions}
					</select>

					<ul>{team1}</ul>
				</div>
				<div className="column">
					<select id="team2-dropdown" value={team2Colour}
					onChange={onChangeDropdown(setTeam2Colour, setTeam1Colour)}>
						{colourOptions}
					</select>

					<ul>{team2}</ul>
				</div>
			</div>
		</>
	);
};
