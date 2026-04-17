"use client";
import {
  Box, Typography, IconButton, Button, Divider, CircularProgress, Paper,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import {
  useGetCartQuery,
  useRemoveFromCartMutation,
  useUpdateCartItemMutation,
  useClearCartMutation,
} from "../services/api";

export default function CartPage() {
  const { data: cart, isLoading } = useGetCartQuery();
  const [removeItem] = useRemoveFromCartMutation();
  const [updateItem] = useUpdateCartItemMutation();
  const [clearCart] = useClearCartMutation();

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  const items = cart?.items ?? [];

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", px: { xs: 2, md: 4 }, py: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 900, mb: 3 }}>Your Cart</Typography>

      {items.length === 0 ? (
        <Box sx={{ textAlign: "center", py: 8 }}>
          <Typography variant="h6" sx={{ color: "#888" }}>Your cart is empty</Typography>
          <Button href="/" variant="contained" sx={{ mt: 3, bgcolor: "black", borderRadius: 20 }}>
            Continue Shopping
          </Button>
        </Box>
      ) : (
        <>
          {items.map((item) => (
            <Paper key={item.id} elevation={0} sx={{ display: "flex", alignItems: "center", gap: 2, p: 2, mb: 2, borderRadius: 3, border: "1px solid #eee" }}>
              <Box sx={{ width: 80, height: 60, bgcolor: "#f5f5f5", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                {item.image ? (
                  <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                ) : (
                  <span style={{ fontSize: 36 }}>👟</span>
                )}
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontWeight: 600 }}>{item.name ?? `Product #${item.productId}`}</Typography>
                <Typography variant="body2" sx={{ color: "#888" }}>${item.price ?? 0}</Typography>
              </Box>
              {/* Quantity controls */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <IconButton
                  size="small"
                  onClick={() => item.quantity > 1 && updateItem({ itemId: item.id, quantity: item.quantity - 1 })}
                >
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <Typography sx={{ minWidth: 24, textAlign: "center" }}>{item.quantity}</Typography>
                <IconButton size="small" onClick={() => updateItem({ itemId: item.id, quantity: item.quantity + 1 })}>
                  <AddIcon fontSize="small" />
                </IconButton>
              </Box>
              <Typography sx={{ fontWeight: 700, minWidth: 60, textAlign: "right" }}>
                ${((item.price ?? 0) * item.quantity).toFixed(2)}
              </Typography>
              <IconButton onClick={() => removeItem(item.id)} color="error">
                <DeleteOutlineIcon />
              </IconButton>
            </Paper>
          ))}

          <Divider sx={{ my: 3 }} />

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Button
              variant="outlined"
              color="error"
              onClick={() => clearCart()}
              sx={{ borderRadius: 20 }}
            >
              Clear Cart
            </Button>
            <Box sx={{ textAlign: "right" }}>
              <Typography variant="h6" sx={{ fontWeight: 900 }}>
                Total: ${cart?.total?.toFixed(2) ?? "0.00"}
              </Typography>
              <Button
                variant="contained"
                sx={{ mt: 1, bgcolor: "black", borderRadius: 20, px: 4 }}
              >
                Checkout
              </Button>
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
}
