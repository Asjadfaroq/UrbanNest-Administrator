import {
  Avatar,
  Box,
  Card,
  CardContent,
  Divider,
  Typography,
} from "@mui/material";
import React from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";

const TopSellersCard = (props) => {
  return (
    <>
      <Card {...props}>
        <CardContent>
          <Typography variant="cardTitle" sx={{ mb: 1 }}>
            Top Sellers
          </Typography>
          <Divider />
          <Box>
            <Box sx={styles.topeSellerRow}>
              <Avatar
                alt="Remy Sharp"
                src="https://robohash.org/reiciendisautemut.png?size=50x50&set=set1"
              />
              <Typography variant="h7">Alberik Achurch</Typography>
              <Typography variant="h6" sx={{ color: "green.normal" }}>
                Premium
              </Typography>
              <VisibilityIcon />
            </Box>
            <Box sx={styles.topeSellerRow}>
              <Avatar
                alt="Remy Sharp"
                src="https://robohash.org/nihilestat.png?size=50x50&set=set1"
              />
              <Typography variant="h7">Alberik Achurch</Typography>
              <Typography variant="h6" sx={{ color: "green.normal" }}>
                Premium
              </Typography>
              <VisibilityIcon />
            </Box>
            <Box sx={styles.topeSellerRow}>
              <Avatar
                alt="Remy Sharp"
                src="https://robohash.org/etfugafacilis.png?size=50x50&set=set1"
              />
              <Typography variant="h7">Alberik Achurch</Typography>
              <Typography variant="h6" sx={{ color: "green.normal" }}>
                Premium
              </Typography>
              <VisibilityIcon />
            </Box>
          </Box>
        </CardContent>
      </Card>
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
  topeSellerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    my: 1,
  },
};
export default TopSellersCard;
