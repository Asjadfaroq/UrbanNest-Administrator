import { Box, Grid, Typography } from "@mui/material";
import React from "react";
import BuyerTable from "./BuyerTable";
import ActiveBuyers from "./ActiveBuyers";
import PropertyAnalyticsCard from "../../../components/PropertyAnalyticsCard";
import BuyerChart from "./BuyerChart";

const Buyer = () => {
  return (
    <>
      <Box>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6} lg={4}>
            <ActiveBuyers sx={styles.item} />
          </Grid>
          <Grid item xs={12} md={6} lg={4}>
            <PropertyAnalyticsCard sx={styles.item} />
          </Grid>
          <Grid item xs={12} md={12} lg={4}>
            <BuyerChart sx={styles.item} />
          </Grid>
        </Grid>

        {/* <Box sx={styles.columnContainer}>
          <ActiveBuyers sx={styles.item} />
          <PropertyAnalyticsCard sx={styles.item} />
          <BuyerChart    sx={styles.item} />
        </Box> */}
        <BuyerTable />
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
  //     mb: 4,
  //   },
  item: {
    mb: 4,
  },
};
export default Buyer;
