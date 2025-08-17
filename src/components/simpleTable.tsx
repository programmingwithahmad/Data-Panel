'use client'
import React, { useMemo, useState } from "react";
import {ColumnDef, useReactTable, getCoreRowModel, getFilteredRowModel, getSortedRowModel} from "@tanstack/react-table";
import {Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel, TextField, Paper, Box} from "@mui/material";
import { tableData } from "@/utils/tableData";


interface Data {
  id: number;
  name: string;
  age: number;
  city: string;
  status: string;
};



const SimpleTable: React.FC = () => {

  // Data for the table
  const data: Data[] = useMemo(() => tableData, []);

  // Column definitions
  const columns = useMemo<ColumnDef<Data>[]>(
    () => [
      {
        accessorKey: "id",
        header: "ID",
        cell: (info) => info.getValue(),
      },
      {
        accessorKey: "name",
        header: "Name",
        cell: (info) => info.getValue(),
      },
      {
        accessorKey: "age",
        header: "Age",
        cell: (info) => info.getValue(),
      },
      {
        accessorKey: "city",
        header: "City",
        cell: (info) => info.getValue(),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: (info) => info.getValue(),
      },
    ],
    []
  );

  // Global filter state
  const [globalFilter, setGlobalFilter] = useState("");

  // Create table instance
  const table = useReactTable({
    data,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <Paper
      elevation={3}
      sx={{
        margin: "16px auto",
        maxWidth: {
            xs: "100%", // Full width on small screens
            sm: "90%", // Default width on medium and larger screens
          },
        padding: "16px",
        borderRadius: "8px",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "16px",
        }}
      >

        {/* Global filter input */}

        <TextField
          variant="outlined"
          size="small"
          placeholder="Search..."
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          sx={{
            width: {
              xs: "100%", // Full width on small screens
              sm: "300px", // Default width on medium and larger screens
            },
          }}
        />
      </Box>

      <TableContainer>
        <Table>
          <TableHead>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                sx={{ backgroundColor: "lightgray" }} 
              >
                {headerGroup.headers.map((header) => (
                  <TableCell
                    key={header.id}
                    align="left" 
                    sx={{ fontWeight: "bold" }} 
                  >
                    {header.isPlaceholder ? null : (
                      <TableSortLabel
                        active={header.column.getIsSorted() !== false}
                        direction={
                          header.column.getIsSorted() === "desc"
                            ? "desc"
                            : "asc"
                        }
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {header.column.columnDef.header as string}
                      </TableSortLabel>
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableHead>
          <TableBody>
            {table.getRowModel().rows.map((row, index) => (
              <TableRow
                key={row.id}
                sx={{
                  backgroundColor: index % 2 === 0 ? "#fafafa" : "#ffffff", // Alternating row colors
                }}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} align="left"> 
                    {cell.renderValue() as React.ReactNode}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default SimpleTable;
