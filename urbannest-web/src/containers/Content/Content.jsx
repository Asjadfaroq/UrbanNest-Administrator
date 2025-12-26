import { Box, Tab, Tabs, Typography } from "@mui/material";
import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import TabPanel from "../../components/TabPanel";
const columns = [
  {
    field: "thumbnail",
    headerName: "Video",
    minWidth: 500,
    flex: 4,
    renderCell: (params) => (
      <Box sx={styles.videoColumn}>
        <img
          src={params.row.thumbnail}
          alt="Video Thumbnail"
          style={styles.videoThumbnail}
        />
        <Box sx={styles.videoDetails}>
          <Typography sx={styles.videoTitle}>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Autem,
            asperiores.
          </Typography>
          <Typography sx={styles.videoDescription}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam
            consequuntur quaerat odit vitae suscipit officia.
          </Typography>
        </Box>
      </Box>
    ),
  },
  {
    field: "visibility",
    headerName: "visibility",
    minWidth: 170,
    flex: 2,
    renderCell: (params) => (
      <Box sx={styles.iconColumn}>
        <VisibilityIcon />
        <Typography sx={styles.iconColumnText}>
          {params.row.visibility}
        </Typography>
      </Box>
    ),
  },
  {
    field: "monetization",
    headerName: "monetization",
    minWidth: 170,
    flex: 2,
    renderCell: (params) => (
      <Box sx={styles.iconColumn}>
        <AttachMoneyIcon />
        <Typography sx={styles.iconColumnText}>
          {params.row.monetization}
        </Typography>
      </Box>
    ),
  },
  {
    field: "views",
    headerName: "views",
    minWidth: 170,
    flex: 1,
  },
  {
    field: "comments",
    headerName: "comments",
    minWidth: 170,
    flex: 1,
  },
];

const videos = [
  {
    id: 1,
    thumbnail:
      "/src/assets/IMAGES/pexels-viniciusvieirafotografia-22703015.jpg",
    visibility: "public",
    monetization: "no",
    views: 100,
    comments: 200,
  },
  {
    id: 2,
    thumbnail:
      "/src/assets/IMAGES/pexels-viniciusvieirafotografia-22703015.jpg",
    visibility: "public",
    monetization: "yes",
    views: 100,
    comments: 200,
  },
];

const posts = [
  {
    id: 1,
    thumbnail:
      "/src/assets/IMAGES/pexels-viniciusvieirafotografia-22703015.jpg",
    visibility: "public",
    monetization: "no",
    views: 100,
    comments: 200,
  },
  {
    id: 2,
    thumbnail:
      "/src/assets/IMAGES/pexels-viniciusvieirafotografia-22703015.jpg",
    visibility: "public",
    monetization: "yes",
    views: 100,
    comments: 200,
  },
  {
    id: 3,
    thumbnail:
      "/src/assets/IMAGES/pexels-viniciusvieirafotografia-22703015.jpg",
    visibility: "public",
    monetization: "no",
    views: 100,
    comments: 200,
  },
  {
    id: 4,
    thumbnail:
      "/src/assets/IMAGES/pexels-viniciusvieirafotografia-22703015.jpg",
    visibility: "public",
    monetization: "yes",
    views: 100,
    comments: 200,
  },
];

const playlists = [
  {
    id: 1,
    thumbnail:
      "/src/assets/IMAGES/pexels-viniciusvieirafotografia-22703015.jpg",
    visibility: "public",
    monetization: "yes",
    views: 100,
    comments: 200,
  },
  {
    id: 2,
    thumbnail:
      "/src/assets/IMAGES/pexels-viniciusvieirafotografia-22703015.jpg",
    visibility: "public",
    monetization: "yes",
    views: 100,
    comments: 200,
  },
];

const lives = [];

const Content = () => {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <>
      <Box>
        <Typography sx={styles.pageTitle} variant="h5">
          Listings
        </Typography>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs value={value} onChange={handleChange}>
            <Tab label="videos" id="tab-0"></Tab>
            <Tab label="live" id="tab-1"></Tab>
            <Tab label="posts" id="tab-2"></Tab>
            <Tab label="playlists" id="tab-3"></Tab>
          </Tabs>
          <TabPanel value={value} index={0}>
            <DataGrid
              rows={videos}
              columns={columns}
              pageSize={25}
              rowsPerPageOption={[25]}
              checkboxSelection
              autoHeight
              rowHeight={70}
            />
          </TabPanel>
          <TabPanel value={value} index={1}>
            <DataGrid
              rows={lives}
              columns={columns}
              pageSize={25}
              rowsPerPageOption={[25]}
              checkboxSelection
              autoHeight
              rowHeight={70}
            />
          </TabPanel>
          <TabPanel value={value} index={2}>
            <DataGrid
              rows={posts}
              columns={columns}
              pageSize={25}
              rowsPerPageOption={[25]}
              checkboxSelection
              autoHeight
              rowHeight={70}
            />
          </TabPanel>
          <TabPanel value={value} index={3}>
            <DataGrid
              rows={playlists}
              columns={columns}
              pageSize={25}
              rowsPerPageOption={[25]}
              checkboxSelection
              autoHeight
              rowHeight={70}
            />
          </TabPanel>
        </Box>
      </Box>
    </>
  );
};

/**@type{import(@mui/material).sxProps} */

const styles = {
  pageTitle: {
    fontSize: "2rem",
    fontWeight: "500",
    mb: 2,
  },
  contentSection: {
    height: "60vh",
    width: "100%",
  },
  iconColumn: {
    display: "flex",
    alignItems: "center",
  },
  iconColumnText: {
    ml: 1,
    fontSize: "0.9rem",
  },
  videoDescription: {
    fontSize: "0.7rem",
    color: "neutral.normal",
    width: 490,
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    overflow: "hidden",
  },
  videoTitle: {
    fontSize: "0.8rem",
    width: 490,
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    overflow: "hidden",
    "&:hover": {
      textDecoration: "underline",
      cursor: "pointer",
    },
    ml: 2,
  },
  videoDetails: {
    fontSize: "0.8rem",
    width: 490,
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    overflow: "hidden",
    "&:hover": {
      textDecoration: "underline",
      cursor: "pointer",
    },
    ml: 2,
  },
  videoThumbnail: { width: 120 },
  videoColumn: {
    width: 120,
  },
};

export default Content;
