import {
  Avatar,
  Box,
  Card,
  CardContent,
  Divider,
  Typography,
} from "@mui/material";
import React from "react";
import ColorText from "./ColorText";

const CommentsCard = (props) => {
  return (
    <>
      <Card {...props}>
        <CardContent>
          <Typography variant="cardTitle">Latest Comments</Typography>
          <Typography variant="h7">
            <ColorText color="neutral.normal">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquid,
              libero.
            </ColorText>
          </Typography>
          <Box sx={styles.commentRow}>
            <Avatar
              sx={styles.avatar}
              src="src/assets/IMAGES/pexels-hngstrm-3654216.jpg"
            />
            <Box>
              <Box sx={styles.commentDetailSection}>
                <Typography sx={styles.postMeta}>React with Azan</Typography>
                <Typography sx={styles.postMeta}>2 weeks ago</Typography>
              </Box>
              <Typography sx={styles.commentText}>
                Get tips from a successfull creator Lorem ipsum dolor sit amet
                consectetur adipisicing elit. Saepe, similique.
              </Typography>
            </Box>
            <Box
              component={"img"}
              sx={styles.videoThumbnail}
              src="/src/assets/IMAGES/pexels-hngstrm-3654216.jpg"
            />
          </Box>
          <Divider />
          <Box sx={styles.commentRow}>
            <Avatar
              sx={styles.avatar}
              src="src/assets/IMAGES/pexels-hngstrm-3654216.jpg"
            />
            <Box>
              <Box sx={styles.commentDetailSection}>
                <Typography sx={styles.postMeta}>React with Azan</Typography>
                <Typography sx={styles.postMeta}>2 weeks ago</Typography>
              </Box>
              <Typography sx={styles.commentText}>
                Get tips from a successfull creator Lorem ipsum dolor sit amet
                consectetur adipisicing elit. Saepe, similique.
              </Typography>
            </Box>
            <Box
              component={"img"}
              sx={styles.videoThumbnail}
              src="/src/assets/IMAGES/pexels-hngstrm-3654216.jpg"
            />
          </Box>
          <Divider />
          <Box sx={styles.commentRow}>
            <Avatar
              sx={styles.avatar}
              src="src/assets/IMAGES/pexels-hngstrm-3654216.jpg"
            />
            <Box>
              <Box sx={styles.commentDetailSection}>
                <Typography sx={styles.postMeta}>React with Azan</Typography>
                <Typography sx={styles.postMeta}>2 weeks ago</Typography>
              </Box>
              <Typography sx={styles.commentText}>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus
                fugit fuga totam distinctio quam praesentium nulla iste? Quasi,
                vitae sequi?
              </Typography>
            </Box>
            <Box
              component={"img"}
              sx={styles.videoThumbnail}
              src="/src/assets/IMAGES/pexels-hngstrm-3654216.jpg"
            />
          </Box>
          <Divider />
          <Typography sx={styles.cardAction} variant="link">
            View More
          </Typography>
        </CardContent>
      </Card>
    </>
  );
};

/**@type{import(@mui/material).sxProps} */

const styles = {
  videoThumbnail: {
    display: "block",
    width: "100px",
    ml: "auto",
  },
  commentRow: {
    display: "flex",
    alignItems: "flex-start",
    mt: 2,
  },
  cardAction: { mt: 2 },
  postMeta: { ml: 1, fontSize: "0.8rem" },
  commentText: {
    fontSize: "0.8rem",
    mt: 1,
    mr: 2,
  },
  commentDetailSection: {
    display: "flex",
    alignItems: "center",
  },
  avatar: { mr: 2 },
};

export default CommentsCard;
