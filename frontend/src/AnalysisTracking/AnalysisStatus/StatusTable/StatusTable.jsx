import React, { useState, useEffect } from "react";
import {
    useReactTable,
    getCoreRowModel,
    flexRender,
} from "@tanstack/react-table";
import styles from "./StatusTable.module.css"
import api from "../../../api"
import axios from "axios";
import { useNavigate } from "react-router-dom";

function StatusTable({ patientId }) {

    const [data, setData] = useState([]);

    useEffect(() => {
        async function fetchStatus() {
            try {
                const response = await api.api_platform.get(`http://localhost:8000/get_patient_tasks/${patientId}`);
                console.log(response.data);
                setData(response.data);
            } catch (error) {
                setData([]);
            }
        }

        fetchStatus();
    }, []);

    const columns = React.useMemo(
        () => [
            {
                accessorKey: "celery_task_id",
                header: "Celery Task ID",
            },
            {
                accessorKey: "status",
                header: "Status",
                cell: ({ getValue }) => {
                    const status = getValue();

                    let className = "";

                    if (status === "FAILURE") className = styles.failure;
                    else if (status === "SUCCESS") className = styles.success;
                    else if (status === "RUNNING") className = styles.running;
                    else if (status === "PENDING") className = styles.pending;

                    return <span className={className}>{status}</span>;
                },
            },
            {
                accessorKey: "updated_at",
                header: "Updated At",
            },
            {
                accessorKey: "created_at",
                header: "Created At",
            },
            {
                accessorKey: "started_at",
                header: "Started At",
            },
        ],
        []
    );

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    return (
        <table border="1">
            <thead>
                {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                            <th key={header.id}>
                                {header.isPlaceholder
                                    ? null
                                    : flexRender(
                                        header.column.columnDef.header,
                                        header.getContext()
                                    )}
                            </th>
                        ))}
                    </tr>
                ))}
            </thead>
            <tbody>
                {table.getRowModel().rows.map((row) => (
                    <tr key={row.id}
                        onClick={() => handleRowClick(row.original.id)}
                    >
                        {row.getVisibleCells().map((cell) => (
                            <td key={cell.id}>
                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default StatusTable;
