import React from "react";
import api from "../api";


async function onSubmit({ form, setForm }) {

    const formData = {
        patient_name: form.patientName,
        patient_id: form.patientID,
        sex: form.sex,
        fastq1: form.fastq1,
        fastq2: form.fastq2
    };

    try {
        const response = await api.api_engine.post(
            "http://localhost:8000/submit_task?patient_id=" + formData.patient_id + "&patient_name=" + formData.patient_name + "&sex=" + formData.sex + "&fastq1=" + formData.fastq1 + "&fastq2=" + formData.fastq2);
        setForm((prevValues) => ({
            ...prevValues,
            analysisSubmitted: true
        }));
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

export default onSubmit;