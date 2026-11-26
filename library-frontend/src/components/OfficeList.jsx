import { useEffect, useState } from "react";
import axios from "axios";
import "./OfficeList.css";

const OFFICE_API_URL = "http://localhost:8082/api/offices";

async function fetchOffices() {
    const response = await axios.get(`${OFFICE_API_URL}/all`);
    return Array.isArray(response.data)
        ? response.data
        : response.data?.content ?? response.data?.offices ?? [];
}

function getLoadError(error) {
    return error.response
        ? "The office list could not be loaded. Please try again."
        : "The office service is unavailable. Make sure the backend is running on port 8082.";
}

function OfficeList() {
    const [offices, setOffices] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [deletingOfficeNumber, setDeletingOfficeNumber] = useState(null);
    const [notice, setNotice] = useState("");

    async function loadOffices() {
        setIsLoading(true);
        setLoadError("");

        try {
            setOffices(await fetchOffices());
        } catch (error) {
            console.error("Error loading offices:", error);
            setLoadError(getLoadError(error));
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        let active = true;

        fetchOffices()
            .then((officeData) => {
                if (active) setOffices(officeData);
            })
            .catch((error) => {
                console.error("Error loading offices:", error);
                if (active) setLoadError(getLoadError(error));
            })
            .finally(() => {
                if (active) setIsLoading(false);
            });

        return () => { active = false; };
    }, []);

    const query = searchTerm.trim().toLowerCase();
    const filteredOffices = query
        ? offices.filter((office) => {
            const name = String(office.name ?? office.officeName ?? "").toLowerCase();
            const number = String(office.officeNumber ?? office.number ?? "").toLowerCase();
            return name.includes(query) || number.includes(query);
        })
        : offices;

    async function deleteOffice(office) {
        const officeNumber = office.officeNumber ?? office.number;
        const officeName = office.name ?? office.officeName ?? "Office";

        if (!window.confirm(`Delete ${officeName} (office #${officeNumber})?`)) return;

        setDeletingOfficeNumber(officeNumber);
        setNotice("");

        try {
            await axios.delete(`${OFFICE_API_URL}/delete/${officeNumber}`);
            setOffices((currentOffices) =>
                currentOffices.filter(
                    (item) => (item.officeNumber ?? item.number) !== officeNumber
                )
            );
            setNotice(`${officeName} was deleted successfully.`);
        } catch (error) {
            console.error("Error deleting office:", error);

            if (error.response?.status === 404) {
                setNotice(`Office ${officeNumber} no longer exists.`);
                await loadOffices();
            } else {
                setNotice(error.response
                    ? "The office could not be deleted. Please try again."
                    : "Could not connect to the backend on port 8082.");
            }
        } finally {
            setDeletingOfficeNumber(null);
        }
    }

    return (
        <main className="office-list">
            <h1>AVAILABLE OFFICES</h1>

            <div className="office-list-search">
                <label htmlFor="office-search">Search by office name or number: </label>
                <input
                    id="office-search"
                    type="search"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                />
                {searchTerm && <button type="button" onClick={() => setSearchTerm("")}>Clear</button>}
            </div>

            {notice && <p className="office-list-message" role="status">{notice}</p>}

            {isLoading ? (
                <p>Loading offices...</p>
            ) : loadError ? (
                <div className="office-list-message" role="alert">
                    <p>{loadError}</p>
                    <button type="button" onClick={loadOffices}>Try again</button>
                </div>
            ) : filteredOffices.length === 0 ? (
                <p>{searchTerm ? "No matching offices." : "No offices available."}</p>
            ) : (
                <>
                    <p className="office-list-count">Showing {filteredOffices.length} of {offices.length} offices</p>
                    <div className="office-list-table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th scope="col">Office name</th>
                                <th scope="col">Office number</th>
                                <th scope="col">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOffices.map((office, index) => {
                                const name = office.name ?? office.officeName ?? "Unnamed office";
                                const number = office.officeNumber ?? office.number ?? "—";

                                return (
                                    <tr key={office.id ?? `${number}-${index}`}>
                                        <td>{name}</td>
                                        <td>{number}</td>
                                        <td>
                                            <button
                                                className="office-list-delete"
                                                type="button"
                                                disabled={deletingOfficeNumber !== null}
                                                onClick={() => deleteOffice(office)}
                                            >
                                                {deletingOfficeNumber === number ? "Deleting..." : "Delete"}
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    </div>
                </>
            )}
        </main>
    );
}

export default OfficeList;
