import { useState } from "react";
import axios from "axios";
import LibraryButton from "./LibraryButton";

function Office() {
    const [officeName, setOfficeName] = useState("");
    const [officeNumber, setOfficeNumber] = useState("");
    const [officeNumberToDelete, setOfficeNumberToDelete] = useState("");

    async function saveOffice() {
        const name = officeName.trim();
        const number = Number(officeNumber);

        if (!name || !Number.isInteger(number) || number <= 0) {
            alert("Enter an office name and a valid positive office number.");
            return;
        }

        try {
            const response = await axios.post("http://localhost:8082/api/offices/save", {
                name,
                officeNumber: number
            });

            if (response.status >= 200 && response.status < 300) {
                alert("Office saved successfully");
                setOfficeName("");
                setOfficeNumber("");
            }
        } catch (error) {
            console.error("Error saving office:", error);

            if (error.response?.status === 409) {
                alert("That office number already exists. Use a different number.");
            } else if (error.response) {
                alert(`Could not save the office: ${error.response.data}`);
            } else {
                alert("Could not connect to the backend on port 8082.");
            }
        }
    }

    async function deleteOffice() {
        const number = Number(officeNumberToDelete);

        if (!Number.isInteger(number) || number <= 0) {
            alert("Enter a valid positive office number to delete.");
            return;
        }

        try {
            const response = await axios.delete(
                `http://localhost:8082/api/offices/delete/${number}`
            );

            if (response.status >= 200 && response.status < 300) {
                alert("Office deleted successfully");
                setOfficeNumberToDelete("");
            }
        } catch (error) {
            console.error("Error deleting office:", error);

            if (error.response?.status === 404) {
                alert(`No office was found with office number ${number}.`);
            } else if (error.response) {
                alert(`Could not delete the office: ${error.response.data}`);
            } else {
                alert("Could not connect to the backend");
            }
        }
    }

    return (
        <div>
            <h1>SAVE OFFICE</h1>

                    <label htmlFor="office-name">OFFICE NAME: </label> <br />
                    <input
                        id="office-name"
                        type="text"
                        value={officeName}
                        onChange={(e) => setOfficeName(e.target.value)}
                    /> <br />

                    <label htmlFor="office-number">OFFICE NUMBER: </label> <br />
                    <input
                        id="office-number"
                        type="number"
                        min="1"
                        value={officeNumber}
                        onChange={(e) => setOfficeNumber(e.target.value)}
                    /> <br />

                    <LibraryButton buttonLabel="SAVE OFFICE" buttonAction={saveOffice} />
            <hr />

            <h1>DELETE OFFICE</h1>

                    <label htmlFor="delete-office-number">OFFICE NUMBER: </label> <br />
                    <input
                        id="delete-office-number"
                        type="number"
                        min="1"
                        value={officeNumberToDelete}
                        onChange={(e) => setOfficeNumberToDelete(e.target.value)}
                    /> <br />

                    <LibraryButton buttonLabel="DELETE OFFICE" buttonAction={deleteOffice} />
            <hr />
        </div>
    );
}

export default Office;
