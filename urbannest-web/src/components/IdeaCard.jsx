import { Box, Card, CardContent, Typography } from "@mui/material";
import React from "react";

const IdeaCard = (props) => {
  return (
    <>
      <Card {...props}>
        <CardContent sx={styles.ideaContent}>
          <Box>
            <Typography variant="cardTitle">Virtual Tours</Typography>
            <Typography sx={styles.ideasQuestion}>
              Lorem ipsum dolor sit amet consectetur adipisicing.
            </Typography>
            <Typography variant="h7">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Accusamus, adipisci?
            </Typography>
            <Typography variant="link" sx={styles.cardAction}>
              Tours
            </Typography>
          </Box>
          <Box
            component={"img"}
            sx={styles.ideaImg}
            src="/src/assets/IMAGES/pexels-viniciusvieirafotografia-22703015.jpg"
          />
        </CardContent>
      </Card>
    </>
  );
};

/**@type{import("@mui/material").SxProps} */

const styles = {
  ideaContent: { display: "flex" },
  ideasQuestion: {
    fontSize: "0.9rem",
    fontWeight: 500,
    my: 2,
  },
  cardAction: {
    mt: 2,
  },
  ideaImg: {
    width: 120,
    alignSelf: "center",
    ml: 5,
  },
};

export default IdeaCard;
