import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import data from "./SellerData";

const columns = [
  { field: "seller_id", headerName: "ID", width: 50 },
  {
    field: "profile_picture",
    headerName: "Image",
    width: 70,
    renderCell: (params) => (
      <img
        src={params.value}
        alt="Profile"
        style={{ width: 50, borderRadius: "50%" }}
      />
    ),
  },
  { field: "name", headerName: "Name", width: 100 },
  { field: "email", headerName: "Email", width: 150 },
  {
    field: "num_posts",
    headerName: "Posts",
    type: "number",
    width: 70,
  },
  {
    field: "num_tours_created",
    headerName: "Tours",
    type: "number",
    width: 70,
  },
  {
    field: "num_active_posts",
    headerName: "Active Posts",
    type: "number",
    width: 100,
  },
  { field: "phone_number", headerName: "Phone Number", width: 120 },
  { field: "city", headerName: "City", width: 100 },
  { field: "membership_level", headerName: "Membership Level", width: 100 },
  {
    field: "average_rating",
    headerName: "Rating",
    type: "number",
    width: 100,
  },

  {
    field: "preferred_contact_method",
    headerName: "Contact Method",
    width: 150,
  },
  {
    field: "total_sales",
    headerName: "Total Sales",
    type: "number",
    width: 150,
  },
  {
    field: "total_listings",
    headerName: "Total Listings",
    type: "number",
    width: 150,
  },
  {
    field: "active_listings",
    headerName: "Active Listings",
    type: "number",
    width: 150,
  },
];

const SellerTable = () => {
  return (
    <div style={{ height: 600, width: "100%" }}>
      <DataGrid
        rows={data}
        columns={columns}
        getRowId={(row) => row.seller_id}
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
};

export default SellerTable;
