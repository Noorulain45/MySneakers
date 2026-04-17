"use client";
import { useRouter } from "next/navigation";
import { Box, Typography, CircularProgress } from "@mui/material";
import Image from "next/image";
import { useGetProductsQuery } from "../services/api";

const categories = [
  { label: "WORKOUT",  image: "/workout.png",  slug: "workout"  },
  { label: "RUN",      image: "/run.png",       slug: "run"      },
  { label: "FOOTBALL", image: "/football.png",  slug: "football" },
];

export default function CategorySection() {
  const { data: products = [], isLoading } = useGetProductsQuery();
  const router = useRouter();

  return (
    <Box id="categories" sx={{ px: { xs: 2, sm: 3, md: 6 }, py: 4, position: "relative", zIndex: 2 }}>
      {/* Title */}
      <Typography
        sx={{
          fontFamily: "Montserrat, sans-serif",
          fontWeight: 800,
          fontSize: { xs: 14, md: 16 },
          color: "black",
          mb: 2,
        }}
      >
        Buy by category
      </Typography>

      {/* Category rows */}
      <Box
        sx={{
          mx: { xs: -2, sm: -3, md: 0 },
          display: "flex",
          flexDirection: "column",
          gap: { xs: 0, md: 2 },
          position: "relative",
          zIndex: 1,
        }}
      >
        {categories.map((cat, index) => {
          const isEven = index % 2 === 1;
          return (
            <Box
              key={cat.label}
              onClick={() => router.push(`/category/${cat.slug}`)}
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: isEven ? "row" : "row-reverse" },
                width: "100%",
                height: { xs: "200px", sm: "240px", md: "420px" },
                overflow: "hidden",
                alignItems: "center",
                cursor: "pointer",
                // Row slide-in on hover
                "&:hover .cat-image": {
                  transform: "scale(1.06)",
                  filter: "brightness(0.75)",
                },
                "&:hover .cat-label": {
                  letterSpacing: "14px",
                  color: "#e63946",
                },
                "&:hover .cat-overlay": {
                  opacity: 1,
                },
                "&:active .cat-image": {
                  transform: "scale(0.98)",
                  transition: "transform 0.1s ease",
                },
              }}
            >
              {/* Image */}
              <Box
                sx={{
                  position: "relative",
                  width: { xs: "100%", md: "58%" },
                  height: { xs: "100%", md: "100%" },
                  flexShrink: 0,
                  overflow: "hidden",
                  borderRadius: { xs: 0, md: "4px" },
                }}
              >
                {/* Image with zoom transition */}
                <Box
                  className="cat-image"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    transition: "transform 0.5s ease, filter 0.5s ease",
                  }}
                >
                  <Image
                    src={cat.image}
                    alt={cat.label}
                    fill
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </Box>

                {/* Hover overlay with "Shop now →" */}
                <Box
                  className="cat-overlay"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    display: { xs: "none", md: "flex" },
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: 0,
                    transition: "opacity 0.4s ease",
                    background: "rgba(0,0,0,0.18)",
                  }}
                >
                  <Typography
                    sx={{
                      color: "white",
                      fontFamily: "Montserrat, sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                      letterSpacing: 3,
                      textTransform: "uppercase",
                      borderBottom: "2px solid white",
                      pb: 0.5,
                    }}
                  >
                    Shop now →
                  </Typography>
                </Box>

                {/* Mobile: gradient + label overlay */}
                <Box
                  sx={{
                    display: { xs: "block", md: "none" },
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to bottom, rgba(0,0,0,0.0) 40%, rgba(0,0,0,0.6) 100%)",
                  }}
                />
                <Box
                  sx={{
                    display: { xs: "flex", md: "none" },
                    position: "absolute",
                    inset: 0,
                    alignItems: "flex-end",
                    justifyContent: "center",
                    pb: 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Montserrat, sans-serif",
                      fontWeight: 800,
                      fontStyle: "italic",
                      fontSize: { xs: 28, sm: 36 },
                      letterSpacing: 8,
                      color: "white",
                      textShadow: "0 2px 8px rgba(0,0,0,0.4)",
                      transition: "letter-spacing 0.3s ease",
                    }}
                  >
                    {cat.label}
                  </Typography>
                </Box>
              </Box>

              {/* Desktop label */}
              <Box
                sx={{
                  display: { xs: "none", md: "flex" },
                  width: "45%",
                  alignItems: "center",
                  justifyContent: "center",
                  px: 4,
                }}
              >
                <Typography
                  className="cat-label"
                  sx={{
                    fontFamily: "Montserrat, sans-serif",
                    fontWeight: 800,
                    fontStyle: "italic",
                    fontSize: 28,
                    letterSpacing: 10,
                    color: "black",
                    transition: "letter-spacing 0.4s ease, color 0.4s ease",
                  }}
                >
                  {cat.label}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* Tagline */}
      <Box
        sx={{
          mt: { xs: 2, md: 5 },
          mb: { xs: 0, md: 2 },
          display: "flex",
          flexDirection: "column",
          alignItems: { xs: "flex-start", md: "center" },
        }}
      >
        {[
          { text: "LOOKS GOOD.", pl: 0 },
          { text: "RUNS GOOD.",  pl: { xs: 5, md: 0 } },
          { text: "FEELS GOOD.", pl: { xs: 10, md: 0 } },
        ].map(({ text, pl }) => (
          <Typography
            key={text}
            sx={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 900,
              fontStyle: "italic",
              fontSize: { xs: 16, sm: 18, md: 20 },
              lineHeight: 1.6,
              color: "black",
              textTransform: "uppercase",
              pl,
            }}
          >
            {text}
          </Typography>
        ))}
      </Box>

      {/* Discount cards */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: 3, md: 2 },
          mt: 3,
        }}
      >
        {isLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", width: "100%", py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          products.slice(0, 2).map((product) => (
            <Box
              key={product.id}
              sx={{
                flex: 1,
                height: { xs: "160px", sm: "180px", md: "273px" },
                bgcolor: "#f5f5f5",
                borderRadius: "18px",
                display: "flex",
                alignItems: "flex-end",
                px: { xs: 2.5, md: 3 },
                py: { xs: 2, md: 3 },
                position: "relative",
                overflow: "visible",
              }}
            >
              {/* Left: text + shop now button */}
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, zIndex: 1, maxWidth: "55%" }}>
                <Typography
                  sx={{
                    fontFamily: "Montserrat, sans-serif",
                    fontWeight: 800,
                    fontSize: { xs: 15, md: 18 },
                    color: "#e63946",
                    fontStyle: "normal",
                  }}
                >
                  -20%{" "}
                  <Box component="span" sx={{ color: "#e63946" }}>
                    Discount
                  </Box>
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "Montserrat, sans-serif",
                    fontWeight: 400,
                    fontSize: { xs: 11, md: 13 },
                    color: "#888",
                  }}
                >
                  on your first purchase
                </Typography>
                {/* Shop now button */}
                <Box
                  onClick={() => router.push(`/category/${product.category}`)}
                  sx={{
                    mt: 0.5,
                    px: 2.5,
                    py: 1,
                    bgcolor: "black",
                    borderRadius: "20px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    "&:hover": { bgcolor: "#222" },
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Montserrat, sans-serif",
                      fontWeight: 500,
                      fontSize: { xs: 11, md: 13 },
                      color: "white",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Shop now
                  </Typography>
                </Box>
              </Box>

              {/* Shoe image — overflows top-right */}
              <Box
                sx={{
                  position: "absolute",
                  right: { xs: -10, md: -10 },
                  top: { xs: -55, md: -75 },
                  width: { xs: "65%", sm: "60%", md: "72%" },
                  height: { xs: "210px", sm: "240px", md: "320px" },
                  pointerEvents: "none",
                }}
              >
                <Image
                  src={product.image || "/Vector.png"}
                  alt={product.name}
                  fill
                  style={{ objectFit: "contain", objectPosition: "right top" }}
                />
              </Box>
            </Box>
          ))
        )}
      </Box>
    </Box>
  );
}
