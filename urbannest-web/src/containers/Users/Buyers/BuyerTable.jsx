import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import { IconButton } from "@mui/material";
import rows from "./BuyerData";

const columns = [
  { field: "id", headerName: "ID", width: 70 },
  { field: "first_name", headerName: "First name", width: 150 },
  { field: "last_name", headerName: "Last name", width: 150 },
  { field: "email", headerName: "Email", width: 170 },
  {
    field: "Account_Verification",
    headerName: "Account Verification",
    width: 150,
  },
  { field: "Posts_Liked", headerName: "Posts Liked", width: 120 },
  {
    field: "Virtual_Tours_Liked",
    headerName: "Virtual Tours Liked",
    width: 170,
  },
  {
    field: "view",
    headerName: "View",
    width: 70,
    renderCell: (params) => {
      return (
        <IconButton onClick={() => handleView(params.row)}>
          <VisibilityIcon />
        </IconButton>
      );
    },
  },
  {
    field: "delete",
    headerName: "Delete",
    width: 70,
    renderCell: (params) => {
      return (
        <IconButton onClick={() => handleDelete(params.row.id)}>
          <DeleteIcon />
        </IconButton>
      );
    },
  },
];

export default function BuyerTable() {
  // Define handleView and handleDelete functions
  const handleView = (row) => {
    // Implement logic for viewing row
  };

  const handleDelete = (id) => {
    // Implement logic for deleting row with given id
  };
  return (
    <div style={{ height: 500, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        getRowId={(row) => row.id}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 10 },
          },
        }}
        pageSizeOptions={[5, 10, 20]}
        checkboxSelection
      />
    </div>
  );
}
