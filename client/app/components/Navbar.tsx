"use client";
import {
  AppBar, Toolbar, IconButton, Box, Badge, Button, Drawer,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { useGetCartQuery } from "../services/api";

const navLinks = [
  { label: "WOMAN", href: "/category/workout" },
  { label: "MEN",   href: "/category/run" },
  { label: "ALL",   href: "/#categories" },
];

export default function Navbar() {
  const { data: cart } = useGetCartQuery();
  const itemCount = cart?.items?.reduce((sum, i) => sum + i.quantity, 0) ?? 0;
  const [active, setActive] = useState("ALL");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: "white", color: "black", borderBottom: "1px solid #eee" }}>
        <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, md: 6 }, minHeight: { xs: 56, md: 64 } }}>

          {/* Mobile: hamburger | Desktop: nav links */}
          <Box sx={{ display: "flex", alignItems: "center", minWidth: 48 }}>
            {/* Hamburger — mobile only */}
            <IconButton
              size="small"
              onClick={() => setDrawerOpen(true)}
              sx={{ display: { xs: "flex", md: "none" }, color: "black" }}
            >
              <MenuIcon />
            </IconButton>

            {/* Nav links — desktop only */}
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 4 }}>
              {navLinks.map(({ label, href }) => {
                const isActive = active === label;
                return (
                  <Button
                    key={label}
                    onClick={() => {
                      setActive(label);
                      if (href.startsWith("/#")) {
                        const id = href.slice(2);
                        if (window.location.pathname !== "/") {
                          router.push("/");
                          setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 300);
                        } else {
                          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                        }
                      } else {
                        router.push(href);
                      }
                    }}
                    disableRipple
                    sx={{
                      color: "black",
                      fontWeight: isActive ? 700 : 400,
                      fontSize: 13,
                      letterSpacing: 1,
                      fontFamily: "Montserrat, sans-serif",
                      borderRadius: 0,
                      minWidth: 0,
                      px: 0,
                      pb: 0.5,
                      textTransform: "uppercase",
                      bgcolor: "transparent",
                      boxShadow: "none",
                      position: "relative",
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: "2px",
                        bgcolor: "black",
                        transform: isActive ? "scaleX(1)" : "scaleX(0)",
                        transition: "transform 0.2s ease",
                      },
                      "&:hover": {
                        bgcolor: "transparent",
                        fontWeight: 700,
                        "&::after": { transform: "scaleX(1)" },
                      },
                    }}
                  >
                    {label}
                  </Button>
                );
              })}
            </Box>
          </Box>

          {/* Centered logo */}
          <Box sx={{ position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
            <Image
              src="/yourSNEAKER.png"
              alt="YourSneaker"
              width={180}
              height={28}
              style={{ objectFit: "contain", display: "block" }}
            />
          </Box>

          {/* Right: icons */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, minWidth: 48, justifyContent: "flex-end" }}>
            <IconButton size="small" sx={{ color: "black", display: { xs: "none", md: "flex" } }}><PersonOutlineIcon /></IconButton>
            <IconButton size="small" sx={{ color: "black", display: { xs: "none", md: "flex" } }}><SearchIcon /></IconButton>
            <Link href="/cart" passHref>
              <IconButton size="small" sx={{ color: "black" }}>
                <Badge badgeContent={itemCount} color="error">
                  <ShoppingBagOutlinedIcon />
                </Badge>
              </IconButton>
            </Link>
          </Box>

        </Toolbar>
      </AppBar>

      {/* Mobile drawer — full screen */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: "100vw", maxWidth: "100%", bgcolor: "white" } }}
      >
        {/* Drawer header — mirrors the navbar */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, height: 56, borderBottom: "1px solid #eee" }}>
          <IconButton size="small" onClick={() => setDrawerOpen(false)} sx={{ color: "black" }}>
            <CloseIcon />
          </IconButton>
          <Image src="/yourSNEAKER.png" alt="YourSneaker" width={180} height={28} style={{ objectFit: "contain" }} />
          <Link href="/cart" passHref>
            <IconButton size="small" sx={{ color: "black" }} onClick={() => setDrawerOpen(false)}>
              <Badge badgeContent={itemCount} color="error">
                <ShoppingBagOutlinedIcon />
              </Badge>
            </IconButton>
          </Link>
        </Box>

        {/* Drawer body */}
        <Box sx={{ px: 3, pt: 4, display: "flex", flexDirection: "column", height: "100%" }}>
          {/* Search row */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
            <SearchIcon sx={{ fontSize: 26, color: "black" }} />
            <Box
              component="span"
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 400,
                fontSize: 15,
                letterSpacing: 3,
                color: "#aaa",
                textTransform: "uppercase",
              }}
            >
              Search
            </Box>
          </Box>

          {/* Login row */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 4 }}>
            <PersonOutlineIcon sx={{ fontSize: 26, color: "black" }} />
            <Box
              component="span"
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 400,
                fontSize: 15,
                letterSpacing: 3,
                color: "#aaa",
                textTransform: "uppercase",
              }}
            >
              Login
            </Box>
          </Box>

          {/* Nav links */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {[
              { label: "ALL",      href: "/#categories" },
              { label: "WOMAN",    href: "/category/workout" },
              { label: "MEN",      href: "/category/run" },
              { label: "WORKOUT",  href: "/category/workout" },
              { label: "RUN",      href: "/category/run" },
              { label: "FOOTBALL", href: "/category/football" },
            ].map(({ label, href }) => {
              const isActive = active === label;
              return (
                <Box
                  key={label}
                  onClick={() => {
                    setActive(label);
                    setDrawerOpen(false);
                    if (href.startsWith("/#")) {
                      const id = href.slice(2);
                      if (window.location.pathname !== "/") {
                        router.push("/");
                        setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 300);
                      } else {
                        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                      }
                    } else {
                      router.push(href);
                    }
                  }}
                  sx={{
                    py: 1.5,
                    cursor: "pointer",
                    borderBottom: isActive ? "2px solid black" : "none",
                    display: "inline-block",
                    width: "fit-content",
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      fontFamily: "Montserrat, sans-serif",
                      fontWeight: isActive ? 800 : 400,
                      fontSize: 16,
                      letterSpacing: 1,
                      color: "black",
                      textTransform: "uppercase",
                    }}
                  >
                    {label}
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* Nike swoosh at bottom */}
          <Box sx={{ mt: "auto", pb: 4, display: "flex", justifyContent: "center" }}>
            <Image src="/NIKE.png" alt="Nike" width={120} height={44} style={{ objectFit: "contain", opacity: 0.85 }} />
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
