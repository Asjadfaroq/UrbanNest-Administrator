import { Box, Typography } from "@mui/material";
import React from "react";
import LatestPostCard from "../../components/LatestPostCard";
import ChannelAnalyticsCard from "../../components/ChannelAnalyticsCard";
import CommentsCard from "../../components/CommentsCard";
import IdeaCard from "../../components/IdeaCard";
import CreatorInsiderCard from "../../components/CreatorInsiderCard";
import LatestAd from "../../components/LatestAd";

const Dashboard = () => {
  return (
    <>
      <Box>
        <Typography sx={styles.pageTitle}>Admin DashBoard</Typography>
        <Box sx={styles.columnContainer}>
          <LatestAd sx={styles.item} />
          <LatestPostCard sx={styles.item} />
          <ChannelAnalyticsCard sx={styles.item} />
          <CommentsCard sx={styles.item} />
          <IdeaCard sx={styles.item} />
          <CreatorInsiderCard sx={styles.item} />
        </Box>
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
  columnContainer: {
    columns: "280px 3",
    maxWidth: 1400,
  },
  item: {
    mb: 2,
  },
};

export default Dashboard;
