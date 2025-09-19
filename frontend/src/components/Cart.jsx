import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  IconButton,
  Stack,
  Divider,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const initialCartItems = [
  { id: 1, name: 'Product A', price: 29.99, quantity: 2 },
  { id: 2, name: 'Product B', price: 49.99, quantity: 1 },
  { id: 3, name: 'Product C', price: 19.99, quantity: 3 },
];

const Cart = () => {
  const [cartItems, setCartItems] = useState(initialCartItems);

  const handleIncrease = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrease = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    alert(`Checkout - Total: $${totalPrice.toFixed(2)}`);
    // Implement your checkout logic here
  };

  if (cartItems.length === 0)
    return (
      <Box p={4} textAlign="center">
        <Typography variant="h5" mb={2}>
          Your cart is empty
        </Typography>
        <Button variant="contained" href="/home">
          Continue Shopping
        </Button>
      </Box>
    );

  return (
    <Box p={4} maxWidth={600} mx="auto">
      <Typography variant="h4" mb={3} fontWeight="bold">
        Shopping Cart
      </Typography>

      <Stack spacing={2}>
        {cartItems.map(({ id, name, price, quantity }) => (
          <Paper key={id} sx={{ p: 2 }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Box>
                <Typography variant="h6">{name}</Typography>
                <Typography color="text.secondary">
                  Price: ${price.toFixed(2)}
                </Typography>
              </Box>

              <Stack direction="row" alignItems="center" spacing={1}>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => handleDecrease(id)}
                >
                  -
                </Button>
                <Typography>{quantity}</Typography>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => handleIncrease(id)}
                >
                  +
                </Button>
                <IconButton
                  color="error"
                  onClick={() => handleRemove(id)}
                  aria-label="remove"
                >
                  <DeleteIcon />
                </IconButton>
              </Stack>
            </Stack>
          </Paper>
        ))}
      </Stack>

      <Divider sx={{ my: 3 }} />

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h6">Total:</Typography>
        <Typography variant="h6" fontWeight="bold">
          ${totalPrice.toFixed(2)}
        </Typography>
      </Box>

      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={handleCheckout}
      >
        Proceed to Checkout
      </Button>
    </Box>
  );
};

export default Cart;
