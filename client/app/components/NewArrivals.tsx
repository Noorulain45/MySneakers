"use client";
import { useEffect, useState } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import Image from "next/image";
import { fetchNewArrivals, HygraphNewArrival } from "../services/hygraph";
import { useAddToCartMutation } from "../services/api";

const FALLBACK: HygraphNewArrival[] = [
  { id: "1", name: "AIR JORDAN 1 MID LIGHT SMOKE GREY", badge: "NEW", image: { url: "/Shoe 1.png" } },
  { id: "2", name: "Air Max 200 SE", badge: "NEW", image: { url: "/Yellow Shoe.png" } },
];

export default function NewArrivals() {
  const [newItems, setNewItems] = useState<HygraphNewArrival[]>(FALLBACK);
  const [addToCart] = useAddToCartMutation();

  useEffect(() => {
    fetchNewArrivals()
      .then((data) => setNewItems(data.length > 0 ? data : FALLBACK))
      .catch(() => setNewItems(FALLBACK));
  }, []);

  return (
    /* Negative margin pulls the cards up into the hero section */
    <Box
      sx={{
        px: { xs: 2, md: 6 },
        mt: "-90px",
        position: "relative",
        zIndex: 10,
        mb: 4,
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: 3,
          flexWrap: { xs: "wrap", md: "nowrap" },
        }}
      >
        {newItems.slice(0, 2).map((product) => (
            <Box
              key={product.id}
              sx={{
                flex: 1,
                minWidth: 0,
                height: { xs: "160px", sm: "200px", md: "220px" },
                bgcolor: "white",
                borderRadius: "18px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
                display: "flex",
                alignItems: "center",
                px: 3,
                py: 2.5,
                position: "relative",
                overflow: "visible",
              }}
            >
              {/* Left: text + cart button */}
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, zIndex: 1, maxWidth: "50%" }}>
                <Typography
                  sx={{
                    color: "#e63946",
                    fontWeight: 900,
                    fontSize: { xs: 26, md: 34 },
                    fontStyle: "italic",
                    lineHeight: 1,
                    fontFamily: "Montserrat, sans-serif",
                  }}
                >
                  NEW
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: 11, md: 13 },
                    color: "#333",
                    textTransform: "uppercase",
                    lineHeight: 1.5,
                    fontFamily: "Montserrat, sans-serif",
                    maxWidth: "140px",
                    wordBreak: "break-word",
                  }}
                >
                  {product.name}
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => addToCart({
                    productId: product.id,
                    quantity: 1,
                    name: product.name,
                    price: 0,
                    image: product.image?.url || "/Vector.png",
                  })}
                  sx={{
                    mt: 0.5,
                    bgcolor: "white",
                    border: "1.5px solid #ddd",
                    borderRadius: "50%",
                    width: 38,
                    height: 38,
                    "&:hover": { bgcolor: "#f5f5f5" },
                  }}
                >
                  <ShoppingCartOutlinedIcon sx={{ fontSize: 18, color: "#333" }} />
                </IconButton>
              </Box>

              {/* Shoe image — large, overflowing top-right */}
              <Box
                sx={{
                  position: "absolute",
                  right: { xs: -16, md: -20 },
                  top: { xs: -50, md: -65 },
                  width: { xs: "76%", md: "82%" },
                  height: { xs: "190px", sm: "230px", md: "300px" },
                  pointerEvents: "none",
                }}
              >
                <Image
                  src={product.image?.url || "/Vector.png"}
                  alt={product.name}
                  fill
                  style={{ objectFit: "contain", objectPosition: "right top", transform: "rotate(-8deg)" }}
                />
              </Box>
            </Box>
          ))}
        </Box>
      {/* Summertime Mood */}
      <Box sx={{ textAlign: "center", mt: 6, mb: 2 }}>
        <Typography
          sx={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 400,
            fontSize: 23,
            color: "#333",
            mb: 0.5,
          }}
        >
          At the moment
        </Typography>
        <Typography
          sx={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 900,
            fontStyle: "italic",
            fontSize: { xs: 36, md: 56 },
            lineHeight: 1.1,
            color: "black",
            textTransform: "uppercase",
            letterSpacing: -1,
          }}
        >
          SUMMERTIME MOOD
        </Typography>
        <Typography
          sx={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 600,
            fontSize: 23,
            color: "#333",
            mt: 2,
          }}
        >
          Fight the heat in a sunny look!
        </Typography>
      </Box>

    </Box>
  );
}
