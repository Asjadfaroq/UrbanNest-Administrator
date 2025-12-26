import React from "react";
import HomeIcon from "@mui/icons-material/Home";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ApartmentIcon from "@mui/icons-material/Apartment";
import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
const PropertyMiddleCard = (props) => {
  return (
    <>
      <Box {...props}>
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Box sx={styles.PropertyBox}>
                  <Box>
                    <Typography variant="cardTitle">Projects</Typography>
                    <Typography
                      variant="h5"
                      sx={{ color: "green.normal", fontWeight: 500 }}
                    >
                      3,456
                    </Typography>
                  </Box>
                  <Box sx={styles.PropertysubBox}>
                    <HomeIcon sx={{ fontSize: 39 }} />
                    <Typography variant="link">VIEW LISTINGS</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Box sx={styles.PropertyBox}>
                  <Box>
                    <Typography variant="cardTitle"> Cities</Typography>
                    <Typography
                      variant="h5"
                      sx={{ color: "green.normal", fontWeight: 500 }}
                    >
                      26
                    </Typography>
                  </Box>
                  <Box sx={styles.PropertysubBox}>
                    <ApartmentIcon sx={{ fontSize: 35 }} />
                    <Typography variant="link">VIEW LISTINGS</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Box sx={styles.PropertyBox}>
                  <Box>
                    <Typography variant="cardTitle">Virtual Tours</Typography>
                    <Typography
                      variant="h5"
                      sx={{ color: "green.normal", fontWeight: 500 }}
                    >
                      2,556
                    </Typography>
                  </Box>
                  <Box sx={styles.PropertysubBox}>
                    <AccountBalanceIcon sx={{ fontSize: 35 }} />
                    <Typography variant="link">VIEW LISTINGS</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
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

export default PropertyMiddleCard;
