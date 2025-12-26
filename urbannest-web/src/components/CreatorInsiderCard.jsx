import { Box, Card, CardContent, Typography } from "@mui/material";
import React from "react";

const CreatorInsiderCard = () => {
  return (
    <>
      <Card>
        <CardContent>
          <Typography variant="cardTitle">Projects</Typography>
          <Box
            component={"img"}
            sx={styles.creatorIMG}
            src="/src/assets/IMAGES/pexels-hngstrm-3654216.jpg"
          />

          <Box>
            <Typography variant="h6" sx={styles.creatorContent}>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            </Typography>
            <Typography variant="h7">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Blanditiis adipisci nisi ratione, facere commodi officia.
            </Typography>
            <Typography sx={styles.creatorLink} variant={"link"}>
              REVIEW PROJECTS
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </>
  );
};

/**@type{import(@mui/material).sxProps} */

const styles = {
  creatorLink: {
    mt: 2,
  },
  creatorContent: {
    mb: 2,
  },
  creatorIMG: {
    width: "100%",
    my: 2,
  },
};
export default CreatorInsiderCard;
