import React, { useState } from "react";
import styles from "./SubmitAnalysis.module.css"
import Sidebar from "../Sidebar/Sidebar"
import onSubmit from "./onSubmit"

function SubmitAnalysis() {

    const [isCollapsed, setIsCollapsed] = useState(false);

    const [form, setForm] = useState({
        patientName: "",
        patientID: "",
        sex: "",
        fastq1: "",
        fastq2: "",
        analysisSubmitted: false,
        error: false,
        errorMessage: []
    });

    function handleChange(event) {
        const value = event.target.value;
        const name = event.target.name;

        setForm((prevValue) => {
            return {
                ...prevValue,
                [name]: value
            };
        });
    }

    return (
        <>
            {form.analysisSubmitted ? (
                <div className={styles.submitAnalysisPage}>
                    <Sidebar
                        isCollapsed={isCollapsed}
                        setIsCollapsed={setIsCollapsed}
                    />
                    <div className={styles.submitAnalysisForm}>
                        <p className={styles.paragraph}>Analysis submitted successfully.</p>
                        <a
                            onClick={() =>
                                setForm({
                                    patientName: "",
                                    patientID: "",
                                    sex: "",
                                    fastq1: "",
                                    fastq2: "",
                                    analysisSubmitted: false,
                                    error: false,
                                    errorMessage: [],
                                })
                            }
                            className={styles.resubmitAnchor}
                        >Submit another analysis.</a>
                    </div>
                </div>
            ) : (
                <div className={styles.submitAnalysisPage}>
                    <Sidebar
                        isCollapsed={isCollapsed}
                        setIsCollapsed={setIsCollapsed}
                    />
                    <div className={styles.submitAnalysisForm}>
                        <h1>Submit new analysis</h1>
                        <input
                            type="text"
                            placeholder="Patient name"
                            autoComplete="off"
                            onChange={handleChange}
                            name="patientName">
                        </input>
                        <input
                            type="text"
                            placeholder="Patient ID"
                            autoComplete="off"
                            onChange={handleChange}
                            name="patientID">
                        </input>
                        <input
                            type="text"
                            placeholder="Sex"
                            autoComplete="off"
                            onChange={handleChange}
                            name="sex">
                        </input>
                        <input
                            type="text"
                            placeholder="FASTQ file 1 path"
                            autoComplete="off"
                            onChange={handleChange}
                            name="fastq1">
                        </input>
                        <input
                            type="text"
                            placeholder="FASTQ file 2 path"
                            autoComplete="off"
                            onChange={handleChange}
                            name="fastq2">
                        </input>
                        <button onClick={() => onSubmit({ form: form, setForm: setForm })}>
                            Submit
                        </button>
                    </div>
                </div >
            )
            }
        </>
    )

}

export default SubmitAnalysis;