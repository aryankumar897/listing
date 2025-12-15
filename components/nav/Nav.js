"use client";

import AddIcon from "@mui/icons-material/Add";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";

import Button from "@mui/material/Button";
import Link from "next/link";

const Nav = () => {
  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "white",
      }}
    >
      <Toolbar>
        <Box
          sx={{
            display: "flex",
            flexGrow: 1,
            justifyContent: "center",

            alignItems: "center",
          }}
        >
          <Link href="/" passHref>
            <Button sx={{ color: "black" }}>Listing</Button>
          </Link>
        </Box>

        <Box
          sx={{
            display: "flex",

            justifyContent: "center",

            alignItems: "center",
          }}
        >
          <Link href="/" passHref>
            <Button sx={{ color: "black" }}>Home</Button>
          </Link>

          <Link href="/blog" passHref>
            <Button sx={{ color: "black" }}>Blog</Button>
          </Link>

          <Link href="/about" passHref>
            <Button sx={{ color: "black" }}>About</Button>
          </Link>

          <Link href="/contact" passHref>
            <Button sx={{ color: "black" }}>Contact</Button>
          </Link>

          <Link href="/package" passHref>
            <Button sx={{ color: "black" }}>Pricing</Button>
          </Link>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexGrow: 1,
            justifyContent: "center",

            alignItems: "center",
          }}
        >
          <Link href="/" passHref>
            <Button
              startIcon={<AddIcon />}
              variant="outlined"
              sx={{ color: "white", backgroundColor: "#ff9a00",
                mr:2



               }}
            >
              Listing
            </Button>
          </Link>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Nav;
