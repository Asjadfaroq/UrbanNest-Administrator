import { DataGrid } from "@mui/x-data-grid";
import React from "react";
import data from "./PropertyData";

const columns = [
  { field: "property_id", headerName: "ID", width: 70 },
  { field: "property_name", headerName: "Name", width: 130 },
  { field: "property_type", headerName: "Type", width: 130 },
  { field: "price", headerName: "Price", type: "number", width: 120 },
  { field: "bedrooms", headerName: "Bedrooms", type: "number", width: 110 },
  { field: "bathrooms", headerName: "Bathrooms", type: "number", width: 120 },
  {
    field: "square_feet",
    headerName: "Square Feet",
    type: "number",
    width: 140,
  },
  { field: "listed_date", headerName: "Listed Date", width: 150 },
  { field: "is_featured", headerName: "Featured", type: "boolean", width: 120 },
];

const PropertyTable = () => {
  return (
    <div style={{ height: 600, width: "100%" }}>
      <DataGrid
        rows={data}
        columns={columns}
        getRowId={(row) => row.property_id}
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

export default PropertyTable;
