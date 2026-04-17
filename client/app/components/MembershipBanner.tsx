"use client";
import { Box, Typography, Button } from "@mui/material";
import Image from "next/image";

export default function MembershipBanner() {
  return (
    <Box sx={{ py: 4 }}>
      <Typography
        sx={{
          fontFamily: "Montserrat, sans-serif",
          fontWeight: 800,
          fontSize: 16,
          color: "black",
          mb: 2,
          textTransform: "uppercase",
          pl: { xs: 2, md: 6 },
        }}
      >
        MORE NIKE PRODUCTS
      </Typography>

      {/* Banner */}
      <Box
        sx={{
          position: "relative",
          width: "1400px",
          maxWidth: "100%",
          height: "324px",
          overflow: "hidden",
        }}
      >
        {/* Background image */}
        <Image
          src="/img11.png"
          alt="Nike Membership"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
        />

        

        {/* Text content */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            px: { xs: 3, md: 5 },
            gap: 1.5,
            maxWidth: { xs: "100%", md: "55%" },
          }}
        >
          <Typography
            sx={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 900,
              fontStyle: "italic",
              fontSize: { xs: 32, md: 52 },
              color: "white",
              lineHeight: 1.0,
              textTransform: "uppercase",
            }}
          >
            YOUR NIKE<br />MEMBERSHIP
          </Typography>

          <Box>
            <Typography
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 400,
                fontSize: { xs: 13, md: 15 },
                color: "rgba(255,255,255,0.95)",
                lineHeight: 1.6,
              }}
            >
              Join our members and show your love with
            </Typography>
            <Typography
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 700,
                fontSize: { xs: 13, md: 15 },
                color: "white",
                lineHeight: 1.6,
              }}
            >
              Nike By You!
            </Typography>
          </Box>

          <Button
            variant="contained"
            sx={{
              mt: 0.5,
              bgcolor: "white",
              color: "black",
              borderRadius: "20px",
              fontSize: 14,
              fontWeight: 600,
              fontFamily: "Montserrat, sans-serif",
              px: 4,
              py: 1,
              textTransform: "none",
              boxShadow: "none",
              width: "fit-content",
              "&:hover": { bgcolor: "#f0f0f0", boxShadow: "none" },
            }}
          >
            Join Us
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
