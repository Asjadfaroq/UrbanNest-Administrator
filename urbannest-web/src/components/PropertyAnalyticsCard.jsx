import { Box, Card, CardContent, Divider, Typography } from "@mui/material";
import React from "react";

const PropertyAnalyticsCard = (props) => {
  return (
    <>
      <Box {...props}>
        <Card sx={styles.MainCards}>
          <CardContent>
            <Typography variant="cardTitle" sx={styles.propAnalyticshead}>
              Property Analytics
            </Typography>
            <Typography variant="h7">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Exercitationem, nobis!
            </Typography>
            <Typography sx={styles.propertyAnaliticsHeading} variant="h5">
              Total Properties
            </Typography>
            <Typography variant="h3">8,766</Typography>
            <Box sx={styles.propertyClassification}>
              <Box sx={styles.propertySubClass}>
                <Typography sx={{ textAlign: "center" }} variant="body1">
                  Plots
                </Typography>
                <Typography sx={{ textAlign: "center" }} variant="body1">
                  293
                </Typography>
              </Box>
              <Divider orientation="vertical" flexItem />
              <Box>
                <Typography sx={{ textAlign: "center" }} variant="body1">
                  Commercial
                </Typography>
                <Typography sx={{ textAlign: "center" }} variant="body1">
                  493
                </Typography>
              </Box>
              <Divider orientation="vertical" flexItem />
              <Box>
                <Typography sx={{ textAlign: "center" }} variant="body1">
                  Residential
                </Typography>
                <Typography sx={{ textAlign: "center" }} variant="body1">
                  693
                </Typography>
              </Box>
            </Box>
            <Typography variant="link" sx={styles.propertyLink}>
              VIEW PROPERTY
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </>
  );
};

/**@type{import(@mui/material).sxProps} */

const styles = {
  propertyClassification: {
    display: "flex",
    justifyContent: "space-between",
    mt: 2,
  },
  propertySubClass: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  propertyAnaliticsHeading: {
    my: 1,
  },
  propAnalyticshead: {
    mt: 1,
  },
  propertyLink: {
    mt: 2,
  },
};
export default PropertyAnalyticsCard;
