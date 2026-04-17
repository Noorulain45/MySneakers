"use client";
import { Box, Typography, IconButton } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Image from "next/image";
import { useRef } from "react";
import { useGetProductsQuery, useAddToCartMutation } from "../services/api";

const MOCK_TOP = [
  { id: 1, name: "Air Max 97",    price: 20.99, image: "", category: "top", badge: "" },
  { id: 2, name: "React Presto",  price: 20.99, image: "", category: "top", badge: "" },
  { id: 3, name: "KD13 EP",       price: 20.99, image: "", category: "top", badge: "" },
];

export default function TopSneakers() {
  const { data: products } = useGetProductsQuery();
  const [addToCart] = useAddToCartMutation();
  const items = products?.slice(0, 6) ?? MOCK_TOP;
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === "right" ? 340 : -340, behavior: "smooth" });
    }
  };

  return (
    <Box sx={{ px: { xs: 2, md: 6 }, py: 4 }}>
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography
          sx={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 800,
            fontSize: 22,
            color: "black",
          }}
        >
          Top sneakers
        </Typography>

        {/* Arrow buttons */}
        <Box sx={{ display: "flex", gap: 1 }}>
          <IconButton
            onClick={() => scroll("left")}
            sx={{
              bgcolor: "#f0f0f0",
              width: 40,
              height: 40,
              "&:hover": { bgcolor: "#e0e0e0" },
            }}
          >
            <ArrowBackIcon fontSize="small" />
          </IconButton>
          <IconButton
            onClick={() => scroll("right")}
            sx={{
              bgcolor: "#f0f0f0",
              width: 40,
              height: 40,
              "&:hover": { bgcolor: "#e0e0e0" },
            }}
          >
            <ArrowForwardIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      {/* Scrollable cards row */}
      <Box
        ref={scrollRef}
        sx={{
          display: "flex",
          gap: { xs: 2, md: 3 },
          overflowX: "auto",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
          pb: 1,
          // On mobile: snap scroll centered
          scrollSnapType: { xs: "x mandatory", md: "none" },
          px: { xs: "calc(50% - 140px)", md: 0 },
        }}
      >
        {items.map((product, index) => {
          const isCenter = index === 1;
          return (
          <Box
            key={product.id}
            sx={{
              flexShrink: 0,
              scrollSnapAlign: { xs: "center", md: "none" },
              width: { xs: isCenter ? "280px" : "220px", md: "400px" },
              height: { xs: isCenter ? "420px" : "360px", md: "580px" },
              bgcolor: "#f2f2f2",
              borderRadius: "18px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              p: 2.5,
              position: "relative",
              overflow: "hidden",
              cursor: "pointer",
              alignSelf: { xs: "center", md: "auto" },
              transition: "box-shadow 0.2s",
              "&:hover": { boxShadow: "0 8px 32px rgba(0,0,0,0.12)" },
            }}
          >
            {/* Watermark Nike swoosh — bottom right */}
            <Box
              sx={{
                position: "absolute",
                bottom: 20,
                right: 10,
                width: 160,
                height: 160,
                opacity: 0.08,
                zIndex: 0,
              }}
            >
              <Image src="/NIKE.png" alt="Nike" fill style={{ objectFit: "contain" }} />
            </Box>

            {/* Shoe image — upper area */}
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: 320,
                zIndex: 1,
              }}
            >
              <Image
                src={product.image || "/Vector.png"}
                alt={product.name}
                fill
                style={{ objectFit: "contain", objectPosition: "center" }}
              />
            </Box>

            {/* Bottom: name, price, cart */}
            <Box sx={{ zIndex: 1 }}>
              <Typography
                sx={{
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 800,
                  fontSize: 18,
                  color: "black",
                  mb: 0.5,
                }}
              >
                {product.name}
              </Typography>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography
                  sx={{
                    fontFamily: "Montserrat, sans-serif",
                    fontWeight: 500,
                    fontSize: 15,
                    color: "#444",
                  }}
                >
                  ${product.price.toFixed(2)}
                </Typography>
                <IconButton
                  onClick={() => addToCart({ productId: String(product.id), quantity: 1, name: product.name, price: product.price, image: product.image || "" })}
                  sx={{
                    bgcolor: "white",
                    border: "1px solid #ddd",
                    borderRadius: "50%",
                    width: 40,
                    height: 40,
                    "&:hover": { bgcolor: "#f5f5f5" },
                  }}
                >
                  <ShoppingCartOutlinedIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Box>
            </Box>
          </Box>
          );
        })}
      </Box>
    </Box>
  );
}
