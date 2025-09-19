import React from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  InputBase,
  Stack,
} from '@mui/material';

import MoreVertIcon from '@mui/icons-material/MoreVert';
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PaymentIcon from '@mui/icons-material/Payment';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <AppBar position="fixed" sx={{ backgroundColor: '#ffa515', boxShadow: 'none' }}>
      <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        {/* LEFT SIDE: Icon + Logo + Title + Home */}
        <Stack direction="row" spacing={2} alignItems="center">
          {/* Three dots */}
          <IconButton sx={{ color: 'black' }}>
            <MoreVertIcon />
          </IconButton>

          {/* Logo + App Name */}
           <Link to='/home'>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
           <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR7xbUVkLMh7-sCFxaXARD8-i9J68CjcPQnw&s"
              alt="Logo"
               style={{ width: 30, height: 30, marginRight: 8, borderRadius: '50%' }}
            />
            <Typography
              variant="h6"
              sx={{ color: 'black', fontWeight: 'bold', textDecoration: 'none' }}
            >
              Amasona
            </Typography>
          </Box>
          </Link>

          {/* Home Icon */}
         
        </Stack>

        {/* RIGHT SIDE: Categories + Search + Cart + Payment */}
        <Stack direction="row" spacing={2} alignItems="center">
          {/* Category links */}
         {[
  { label: 'Men', path: '/men' },
  { label: 'Women', path: '/women' },
  { label: 'Kids', path: '/kids' },
  { label: 'Cosmetics', path: '/cosmetics' },
].map(({ label, path }) => (
  <Typography
    key={label}
    component={Link}
    to={path}
    sx={{
      color: 'black',
      fontWeight: 'normal',
      textDecoration: 'underline',
      cursor: 'pointer',
      '&:hover': { color: '#d27007' },
    }}
  >
    {label}
  </Typography>
))}

          {/* Search bar */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: 'white',
              px: 1.5,
              py: 0.5,
              borderRadius: 5,
              minWidth: '180px',
            }}
          >
            <SearchIcon sx={{ color: 'gray', mr: 1 }} />
            <InputBase
              placeholder="Search..."
              sx={{ color: 'black', width: '100%' }}
            />
          </Box>

          {/* Icons */}
          <IconButton sx={{ color: 'black' }}>
            <ShoppingCartIcon />
          </IconButton>
          <Link to='/payment'>
          <IconButton sx={{ color: 'black' }}>
            
            <PaymentIcon />
            
          </IconButton>
          </Link>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
