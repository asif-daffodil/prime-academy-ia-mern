import axios from "axios";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";

const DataTable = lazy(() => import("react-data-table-component"));

const columns = [
    {
        name: "Student name",
        selector: (student) => student.sName,
        sortable: true,
    },
    {
        name: "Email",
        selector: (student) => student.sEmail,
        sortable: true,
        wrap: true,
    },
    {
        name: "Gender",
        selector: (student) => student.gender,
        sortable: true,
    },
    {
        name: "Skills",
        selector: (student) => Array.isArray(student.skills) ? student.skills.join(", ") : "",
        wrap: true,
    },
];

const AllStudent = () => {
    const [students, setStudents] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [paginationReset, setPaginationReset] = useState(false);

    const filteredStudents = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();
        if (!query) {
            return students;
        }

        return students.filter((student) => {
            const values = [
                student.sName,
                student.sEmail,
                student.gender,
                ...(Array.isArray(student.skills) ? student.skills : []),
            ];
            return values.some((value) => String(value ?? "").toLowerCase().includes(query));
        });
    }, [searchTerm, students]);

    useEffect(() => {
        const controller = new AbortController();

        const loadStudents = async () => {
            try {
                const { data } = await axios.get("http://localhost:3000/students", {
                    signal: controller.signal,
                });

                if (!Array.isArray(data)) {
                    throw new Error("The students endpoint returned an unexpected response.");
                }

                setStudents(data);
            } catch (error) {
                if (controller.signal.aborted) {
                    return;
                }

                setLoadError(error instanceof Error ? error.message : "Could not load students.");
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        loadStudents();
        return () => controller.abort();
    }, []);

    return (
        <main className="min-h-[calc(100vh-4rem)] bg-neutral-50 px-4 py-10 md:px-8 md:py-14 dark:bg-neutral-950">
            <div className="mx-auto max-w-7xl">
                <header className="mb-7">
                    <p className="font-mono text-xs tracking-widest text-neutral-600 uppercase dark:text-neutral-400">Student directory</p>
                    <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">All students</h1>
                    <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                        Browse student profiles, contact details, and skills.
                    </p>
                </header>

                {loadError && (
                    <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                        Could not load students: {loadError}
                    </p>
                )}

                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <p aria-live="polite" className="text-sm text-neutral-600 dark:text-neutral-400">
                        {filteredStudents.length} {filteredStudents.length === 1 ? "student" : "students"}
                    </p>
                    <div className="w-full sm:max-w-sm">
                        <label htmlFor="student-search" className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                            Search students
                        </label>
                        <input
                            id="student-search"
                            type="search"
                            value={searchTerm}
                            onChange={(event) => {
                                setSearchTerm(event.target.value);
                                setPaginationReset((reset) => !reset);
                            }}
                            placeholder="Name, email, gender, or skill"
                            className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-neutral-500 focus:ring-2 focus:ring-neutral-200 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:focus:border-neutral-500 dark:focus:ring-neutral-700"
                        />
                    </div>
                </div>

                <section aria-label="Student records" className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:ring-neutral-800">
                    <Suspense fallback={<p className="p-6 text-sm text-neutral-600 dark:text-neutral-400">Loading table...</p>}>
                        <DataTable
                            columns={columns}
                            data={filteredStudents}
                            keyField="id"
                            pagination
                            paginationPerPage={5}
                            paginationRowsPerPageOptions={[5, 10, 25, 50]}
                            paginationResetDefaultPage={paginationReset}
                            highlightOnHover
                            progressPending={isLoading}
                            progressComponent={<p className="p-6 text-sm text-neutral-600 dark:text-neutral-400">Loading students...</p>}
                            noDataComponent={
                                loadError
                                    ? "Student records could not be displayed."
                                    : searchTerm.trim()
                                        ? "No students match your search."
                                        : "No student records found."
                            }
                        />
                    </Suspense>
                </section>
            </div>
        </main>
    );
};

export default AllStudent;
