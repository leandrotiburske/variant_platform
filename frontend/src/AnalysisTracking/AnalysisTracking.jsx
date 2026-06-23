import React, { useState } from "react";
import styles from "./AnalysisTracking.module.css"
import Sidebar from "../Sidebar/Sidebar"
import Table from "./Table/Table"

function AnalysisTracking() {

    const [isCollapsed, setIsCollapsed] = useState(false);

    const [form, setForm] = useState({
        patientName: "",
        patientID: "",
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
            <div className={styles.submittedAnalysisPage}>
                <Sidebar
                    isCollapsed={isCollapsed}
                    setIsCollapsed={setIsCollapsed}
                />
                <div className={styles.submittedAnalysisPageContent}>
                    <h1 className={styles.title}>Analysis Tracking</h1>
                    <h2 className={styles.subtitle}>Select a patient to view their analysis</h2>
                    <div className={styles["table-wrapper"]}>
                        <Table />
                    </div>
                </div>
            </div >
        </>
    )

}

export default AnalysisTracking;