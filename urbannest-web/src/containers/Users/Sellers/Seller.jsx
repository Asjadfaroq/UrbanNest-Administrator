import { Box, Grid, Typography } from "@mui/material";
import React from "react";
import SellerTable from "./SellerTable";
import TopSellersCard from "./TopSellersCard";
import SellerChart from "./SellerChart";

const Seller = () => {
  return (
    <>
      <Box>
        <Grid container spacing={2}>
          <Grid item lg={6} md={12} xs={12}>
            <TopSellersCard sx={styles.item} />
          </Grid>
          <Grid item lg={6} md={12} xs={12}>
            <SellerChart sx={styles.item} />
          </Grid>
        </Grid>
        <SellerTable />
      </Box>
    </>
  );
};

/**@type{import("@mui/material").SxProps} */
const styles = {
  pageTitle: {
    fontSize: "2rem",
    fontWeight: "500",
    mb: 2,
  },
  //   columnContainer: {
  //     columns: "280px 3",
  //     maxWidth: 1400,
  //   },
  item: {
    mb: 2,
  },
};

export default Seller;
