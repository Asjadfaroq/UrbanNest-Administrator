import { Box, Card, CardContent, Divider, Typography } from "@mui/material";
import React from "react";

const LatestAd = (props) => {
  return (
    <>
      <Card {...props}>
        <CardContent>
          <Typography variant="cardTitle">Latest Ad Posted</Typography>
          <Box sx={styles.latestVideoContainer}>
            <Box
              sx={styles.latestVideoThumbnail}
              component={"img"}
              src="/src/assets/IMAGES/pexels-viniciusvieirafotografia-22703015.jpg"
            />
            <Typography sx={styles.latestVideoTitle}>
              Lorem ipsum dolor sit amet
            </Typography>
          </Box>
          <Typography variant="h7" sx={styles.latestVideoTimeLabel}>
            First 6 Hours
          </Typography>
          <Box sx={styles.LatestVideoStatsRows}>
            <Typography variant="h7">Views</Typography>
            <Typography variant="h7">225</Typography>
          </Box>
          <Divider />
          <Box sx={styles.LatestVideoStatsRows}>
            <Typography variant="h7">Likes</Typography>
            <Typography variant="h7">25</Typography>
          </Box>
          <Divider />

          <Typography variant="link" sx={styles.cardAction}>
            Go to Ad Analytics
          </Typography>
          <Typography variant="link" sx={styles.cardAction}>
            See Comments(12)
          </Typography>
        </CardContent>
      </Card>
    </>
  );
};

/**@type {import("@mui/material").SxProps} */
const styles = {
  latestVideoContainer: {
    width: "100%",
    position: "relative",
  },
  latestVideoThumbnail: {
    width: "100%",
    mt: 1,
    filter: "brightness(20%)",
    display: "block",
  },
  latestVideoTitle: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: "1rem",
    color: "neutral.light",
    fontWeight: "bold",
    mb: 2,
  },
  latestVideoTimeLabel: {
    color: "neutral.normal",
    mt: 2,
  },
  LatestVideoStatsRows: {
    display: "flex",
    justifyContent: "space-between",
    mt: 2,
    mb: 1,
  },
  cardAction: {
    mt: 2,
  },
};

export default LatestAd;
