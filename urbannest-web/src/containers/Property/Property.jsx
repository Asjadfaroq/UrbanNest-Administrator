import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
import React from "react";
import PropertyTable from "./PropertyTable";
import PropertyAnalyticsCard from "../../components/PropertyAnalyticsCard";
import PropertyMiddleCard from "./PropertyMiddleCard";
import PropertyChart from "./PropertyChart";

const Property = () => {
  return (
    <>
      <Box>
        <Grid container spacing={1}>
          <Grid item xs={12} md={6} lg={4}>
            <PropertyAnalyticsCard sx={styles.item} />
          </Grid>
          <Grid item xs={12} md={6} lg={4}>
            <PropertyMiddleCard sx={styles.item} />
          </Grid>
          <Grid item xs={12} md={6} lg={4}>
            <PropertyChart sx={styles.item} />
          </Grid>
        </Grid>
        <PropertyTable />
      </Box>
    </>
  );
};

/**@type{import("@mui/material").SxProps} */
const styles = {
  item: {
    mb: 4,
  },
  PropertyBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  PropertysubBox: {
    textAlign: "center",
  },
};

export default Property;
