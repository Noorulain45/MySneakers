"use client";
import { Box, Typography, Button } from "@mui/material";
import Image from "next/image";

export default function HeroBanner() {
  return (
    <Box>
      {/* Top promo strip — bg img home */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          maxWidth: "1400px",
          mx: "auto",
          height: { xs: "auto", md: "300px" },
          overflow: "hidden",
          display: "flex",
        }}
      >
        {/* Grid image — fills the full container */}
        <Box
          sx={{
            position: { xs: "relative", md: "absolute" },
            inset: 0,
            width: "100%",
            height: { xs: "260px", sm: "300px", md: "100%" },
          }}
        >
          <Image
            src="/bg img home.png"
            alt="promo background"
            fill
            style={{ objectFit: "cover", objectPosition: "right center" }}
            priority
          />
        </Box>

        {/* Black text content — overlays left 45% on desktop, stacks below on mobile */}
        <Box
          sx={{
            position: { xs: "relative", md: "absolute" },
            top: 0,
            left: 0,
            bottom: 0,
            width: { xs: "100%", md: "48%" },
            bgcolor: "black",
            color: "white",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            px: { xs: 3, md: 6 },
            py: { xs: 3, md: 4 },
            zIndex: 2,
          }}
        >
          <Typography
            sx={{
              fontWeight: 900,
              fontSize: { xs: 22, md: 36 },
              lineHeight: 1.05,
              textTransform: "uppercase",
              letterSpacing: -0.5,
              fontStyle: "italic",
            }}
          >
            WE ARE NEVER DONE
          </Typography>

          <Box sx={{ mt: 1.5 }}>
            <Typography sx={{ fontWeight: 700, color: "white", fontSize: { xs: 12, md: 14 }, lineHeight: 1.7, display: "block" }}>
              Celebrating 50 years of Nike from May 16th!
            </Typography>
            <Typography sx={{ fontWeight: 700, color: "white", fontSize: { xs: 12, md: 14 }, lineHeight: 1.7, display: "block" }}>
              Exclusive products, experiences and much more
            </Typography>
            <Typography sx={{ fontWeight: 700, color: "white", fontSize: { xs: 12, md: 14 }, lineHeight: 1.7, display: "block" }}>
              await you for five days. Scan and join the Nike app!
            </Typography>
          </Box>

          <Button
            variant="contained"
            onClick={() => document.getElementById("footer")?.scrollIntoView({ behavior: "smooth" })}
            sx={{
              mt: 2,
              color: "black",
              bgcolor: "white",
              borderRadius: "16px",
              fontSize: { xs: 13, md: 15 },
              fontWeight: 600,
              px: { xs: 3, md: 5 },
              py: 1.4,
              alignSelf: "flex-start",
              textTransform: "none",
              boxShadow: "none",
              minWidth: { xs: 160, md: 220 },
              fontFamily: "Montserrat, sans-serif",
              "&:hover": { bgcolor: "#f0f0f0", boxShadow: "none" },
            }}
          >
            Celebrate with us
          </Button>
        </Box>
      </Box>

      {/* Ticker — static white strip */}
      <Box
        sx={{
          bgcolor: "white",
          color: "black",
          py: 1,
          maxWidth: "1400px",
          width: "100%",
          mx: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          overflow: "hidden",
          borderTop: "1px solid #e0e0e0",
          borderBottom: "1px solid #e0e0e0",
        }}
      >
        {Array(6).fill("JUST DO IT ✓").map((text, i) => (
          <Typography
            key={i}
            component="span"
            sx={{
              fontSize: { xs: 11, md: 14 },
              fontWeight: 700,
              letterSpacing: 2,
              whiteSpace: "nowrap",
              px: 1,
            }}
          >
            {text}
          </Typography>
        ))}
      </Box>

      {/* Hero image area — image 3 blurred */}
      <Box
        sx={{
          position: "relative",
          maxWidth: "1400px",
          width: "100%",
          height: { xs: "300px", sm: "450px", md: "700px" },
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mx: "auto",
        }}
      >
        <Image
          src="/image 3.png"
          alt="hero background"
          fill
          style={{ objectFit: "cover", objectPosition: "center", filter: "blur(4px)", transform: "scale(1.05)" }}
          priority
        />

        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Image
            src="/Vector.png"
            alt="Nike Swoosh"
            width={370}
            height={131.29}
            style={{ objectFit: "contain", filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.4))" }}
          />
        </Box>
      </Box>
    </Box>
  );
}
