"use client";
import { useParams, useRouter } from "next/navigation";
import { Box, Typography, IconButton, CircularProgress } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import Image from "next/image";
import { useGetProductsByCategoryQuery, useAddToCartMutation } from "../../services/api";

const CATEGORY_META: Record<string, { label: string; image: string; description: string }> = {
  workout: { label: "WORKOUT", image: "/workout.png", description: "Train harder, go further." },
  run:     { label: "RUN",     image: "/run.png",     description: "Built for every stride." },
  football:{ label: "FOOTBALL",image: "/football.png",description: "Dominate the pitch." },
};

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const meta = CATEGORY_META[slug] ?? { label: slug?.toUpperCase(), image: "", description: "" };

  const { data: products = [], isLoading } = useGetProductsByCategoryQuery(slug);
  const [addToCart] = useAddToCartMutation();

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "white" }}>
      {/* Back button — fixed so it's always clickable */}
      <IconButton
        onClick={handleBack}
        sx={{
          position: "fixed",
          top: { xs: 64, md: 72 },
          left: 16,
          zIndex: 100,
          bgcolor: "rgba(0,0,0,0.45)",
          backdropFilter: "blur(4px)",
          color: "white",
          "&:hover": { bgcolor: "rgba(0,0,0,0.65)" },
        }}
      >
        <ArrowBackIcon />
      </IconButton>

      {/* Hero banner for category */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: "220px", md: "380px" },
          overflow: "hidden",
        }}
      >
        {meta.image && (
          <Image
            src={meta.image}
            alt={meta.label}
            fill
            style={{ objectFit: "cover", objectPosition: "center", filter: "brightness(0.6)" }}
            priority
          />
        )}

        {/* Category title */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
          }}
        >
          <Typography
            sx={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 900,
              fontStyle: "italic",
              fontSize: { xs: 40, md: 72 },
              letterSpacing: { xs: 8, md: 16 },
              color: "white",
              textShadow: "0 4px 20px rgba(0,0,0,0.4)",
              textTransform: "uppercase",
            }}
          >
            {meta.label}
          </Typography>
          <Typography
            sx={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 500,
              fontSize: { xs: 13, md: 16 },
              color: "rgba(255,255,255,0.85)",
              letterSpacing: 2,
            }}
          >
            {meta.description}
          </Typography>
        </Box>
      </Box>

      {/* Products grid */}
      <Box sx={{ px: { xs: 2, sm: 4, md: 8 }, py: { xs: 4, md: 6 } }}>
        <Typography
          sx={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 800,
            fontSize: { xs: 16, md: 20 },
            color: "black",
            mb: 3,
          }}
        >
          {isLoading ? "Loading..." : `${products.length} product${products.length !== 1 ? "s" : ""}`}
        </Typography>

        {isLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
            <CircularProgress />
          </Box>
        ) : products.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 10 }}>
            <Typography
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 600,
                fontSize: 18,
                color: "#888",
              }}
            >
              No products found in this category yet.
            </Typography>
          </Box>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)", md: "repeat(4, 1fr)" },
              gap: { xs: 2, md: 3 },
            }}
          >
            {products.map((product) => (
              <Box
                key={product.id}
                sx={{
                  bgcolor: "#f5f5f5",
                  borderRadius: "16px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  cursor: "pointer",
                  transition: "transform 0.25s ease, box-shadow 0.25s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 12px 32px rgba(0,0,0,0.12)",
                  },
                }}
              >
                {/* Product image */}
                <Box sx={{ position: "relative", width: "100%", height: { xs: 140, md: 200 }, bgcolor: "#ececec" }}>
                  <Image
                    src={product.image || "/Vector.png"}
                    alt={product.name}
                    fill
                    style={{ objectFit: "contain", padding: "12px" }}
                  />
                  {product.badge && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: 10,
                        left: 10,
                        bgcolor: "#e63946",
                        color: "white",
                        fontFamily: "Montserrat, sans-serif",
                        fontWeight: 800,
                        fontSize: 11,
                        px: 1,
                        py: 0.3,
                        borderRadius: "4px",
                      }}
                    >
                      {product.badge}
                    </Box>
                  )}
                </Box>

                {/* Info */}
                <Box sx={{ p: { xs: 1.5, md: 2 }, display: "flex", flexDirection: "column", gap: 0.5, flex: 1 }}>
                  <Typography
                    sx={{
                      fontFamily: "Montserrat, sans-serif",
                      fontWeight: 700,
                      fontSize: { xs: 12, md: 14 },
                      color: "black",
                      lineHeight: 1.3,
                    }}
                  >
                    {product.name}
                  </Typography>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: "auto", pt: 1 }}>
                    <Typography
                      sx={{
                        fontFamily: "Montserrat, sans-serif",
                        fontWeight: 600,
                        fontSize: { xs: 13, md: 15 },
                        color: "#222",
                      }}
                    >
                      ${product.price.toFixed(2)}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={() => addToCart({ productId: product.id, quantity: 1, name: product.name, price: product.price, image: product.image })}
                      sx={{
                        bgcolor: "black",
                        color: "white",
                        width: 32,
                        height: 32,
                        "&:hover": { bgcolor: "#333" },
                      }}
                    >
                      <ShoppingCartOutlinedIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}
