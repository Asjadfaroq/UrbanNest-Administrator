import { Box, Card, CardContent, Divider, Typography } from "@mui/material";
import React from "react";

const LatestPostCard = (props) => {
  return (
    <>
      <Card {...props}>
        <CardContent>
          <Typography variant="cardTitle">Latest Posts</Typography>
          <Box sx={styles.cardHeader}>
            <Box
              sx={styles.avatarImg}
              title="avatar"
              component={"img"}
              src="/src/assets/IMAGES/pexels-viniciusvieirafotografia-22703015.jpg"
            />
            <Typography variant="h7" sx={styles.cardHeaderTitle}>
              React with Azan Jan 19, 2023
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" sx={styles.postCardMainContent}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae
              quos quibusdam quia accusantium dolorum recusandae nisi at
              molestiae neque atque.
            </Typography>
          </Box>
          <Divider />
          <Box sx={styles.postCardLikes}>
            <Box>
              <Typography variant="h6" sx={styles.postCardComm}>
                Likes
              </Typography>
              <Typography variant="h6" sx={styles.postCardComm}>
                12
              </Typography>
            </Box>
            <Box>
              <Typography variant="h6" sx={styles.postCardComm}>
                Comments
              </Typography>
              <Typography variant="h6" sx={styles.postCardComm}>
                6
              </Typography>
            </Box>
          </Box>
          <Box sx={styles.postCommunity}>
            <Typography variant="link" sx={styles.postCommunitytypo}>
              GO TO COMMUNITY LAB
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </>
  );
};

/**@type{import("@mui/material").SxProps} */

const styles = {
  cardHeader: {
    mt: 2,
    display: "flex",
    alignItems: "center",
  },
  avatarImg: {
    width: "50px",
    height: "50px",
    display: "block",
    borderRadius: "50%",
    mr: 2,
  },
  cardHeaderTitle: {
    color: "neutral.normal",
  },
  postCardMainContent: {
    my: 3,
  },
  postCardLikes: {
    display: "flex",
    justifyContent: "space-between",
    mt: 2,
  },
  postCardComm: {
    color: "neutral.normal",
  },
  postCommunity: {
    mt: 2,
  },
};

export default LatestPostCard;
