import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../../Sidebar/Sidebar.jsx";
import StatusTable from "./StatusTable/StatusTable.jsx";
import styles from "./AnalysisStatus.module.css";

function AnalysisStatus() {

    const [isCollapsed, setIsCollapsed] = useState(false);

    const { subject_id } = useParams();

    return (
        <>
            <div className={styles["analysisStatusPage"]}>
                <Sidebar
                    isCollapsed={isCollapsed}
                    setIsCollapsed={setIsCollapsed} />
                <div className={styles["table-wrapper"]}>
                    <StatusTable patientId={subject_id} />
                </div>
            </div>
        </>
    )

}

export default AnalysisStatus;
