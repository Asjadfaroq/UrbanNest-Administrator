import { Box, Card, CardContent, Divider, Typography } from "@mui/material";

const ActiveBuyers = (props) => {
  return (
    <>
      <Card {...props}>
        <CardContent>
          <Typography variant="cardTitle" sx={styles.regionalInfohead}>
            Regional Info
          </Typography>
          <Divider />
          <Box sx={styles.buyerActiveRow}>
            <Typography variant="h7">Buyers from Asia :</Typography>
            <Typography variant="h7">20%</Typography>
          </Box>
          <Box sx={styles.buyerActiveRow}>
            <Typography variant="h7">Buyers from Africa :</Typography>
            <Typography variant="h7">24%</Typography>
          </Box>

          <Box sx={styles.buyerActiveRow}>
            <Typography variant="h7">Buyers from North America :</Typography>
            <Typography variant="h7">27%</Typography>
          </Box>

          <Box sx={styles.buyerActiveRow}>
            <Typography variant="h7">Buyers from South America :</Typography>
            <Typography variant="h7">10%</Typography>
          </Box>

          <Box sx={styles.buyerActiveRow}>
            <Typography variant="h7">Buyers from Antarctica :</Typography>
            <Typography variant="h7">4%</Typography>
          </Box>

          <Box sx={styles.buyerActiveRow}>
            <Typography variant="h7">Buyers from Europe :</Typography>
            <Typography variant="h7">50%</Typography>
          </Box>
          <Box sx={styles.buyerActiveRow}>
            <Typography variant="h7">Buyers from Australia :</Typography>
            <Typography variant="h7">23%</Typography>
          </Box>
        </CardContent>
      </Card>
    </>
  );
};

/**@type{import("@mui/material").SxProps} */
const styles = {
  buyerActiveRow: {
    display: "flex",
    justifyContent: "space-between",
    mt: 2,
  },
  regionalInfohead: {
    mb: 2,
  },
};

export default ActiveBuyers;
