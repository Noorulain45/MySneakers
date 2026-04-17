"use client";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";

const leftLinks = [
  { label: "ALL",   href: "/#categories" },
  { label: "WOMAN", href: "/category/workout" },
  { label: "MEN",   href: "/category/run" },
];
const rightLinks = [
  { label: "WORKOUT",  href: "/category/workout" },
  { label: "RUN",      href: "/category/run" },
  { label: "FOOTBALL", href: "/category/football" },
];

export default function Footer() {
  const router = useRouter();

  const handleNav = (href: string) => {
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
  };
  return (
    <Box
      component="footer"
      id="footer"
      sx={{
        bgcolor: "black",
        color: "white",
        width: "100%",
        height: { xs: "auto", md: "320px" },
        transform: "rotate(0deg)",
        opacity: 1,
      }}
    >
      {/* Inner constrained layout */}
      <Box
        sx={{
          maxWidth: "1400px",
          mx: "auto",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: { xs: 4, md: 8 },
          py: { xs: 5, md: 0 },
          position: "relative",
        }}
      >
        {/* Left links */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, flex: "0 0 auto" }}>
          {leftLinks.map(({ label, href }) => (
            <Typography
              key={label}
              onClick={() => handleNav(href)}
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: 13,
                fontWeight: 400,
                letterSpacing: 3,
                color: "white",
                cursor: "pointer",
                "&:hover": { opacity: 0.7 },
              }}
            >
              {label}
            </Typography>
          ))}
        </Box>

        {/* Center logo — absolutely centered within the inner box */}
        <Box
          sx={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: 180, md: 260 },
            height: { xs: 120, md: 180 },
          }}
        >
          <Image
            src="/Group 65.png"
            alt="Nike ВСЕ БУДЕ УКРАЇНА"
            fill
            style={{ objectFit: "contain" }}
          />
        </Box>

        {/* Right links */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, flex: "0 0 auto", textAlign: "right" }}>
          {rightLinks.map(({ label, href }) => (
            <Typography
              key={label}
              onClick={() => handleNav(href)}
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontSize: 13,
                fontWeight: 400,
                letterSpacing: 3,
                color: "white",
                cursor: "pointer",
                "&:hover": { opacity: 0.7 },
              }}
            >
              {label}
            </Typography>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
