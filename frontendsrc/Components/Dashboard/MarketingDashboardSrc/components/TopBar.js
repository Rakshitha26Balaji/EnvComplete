import React from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Select,
  MenuItem,
  Stack,
  IconButton,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

export default function TopBar({
  title,
  tabs,
  onTabChange,
  activeTab,
  fy,
  onFYChange,
  onMenuClick,
}) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'linear-gradient(90deg, #f8fbff, #eef5ff)',
        borderBottom: '1px solid #e3edf9',
        color: '#1e3a8a',
        backdropFilter: 'blur(8px)',
      }}
    >
      <Toolbar sx={{ padding: '0 24px', height: '60px' }}>
        {/* Mobile menu */}
        <IconButton
          sx={{ display: { xs: 'flex', md: 'none' }, mr: 2 }}
          onClick={onMenuClick}
        >
          <MenuIcon />
        </IconButton>

        {/* Title
        <Typography sx={{ fontSize: '18px', fontWeight: 600, flex: 1 }}>
          {title}
        </Typography> */}

        {/* Right Section */}
        <Stack direction="row" spacing={2} alignItems="center">
          {/* Tabs */}
          {tabs && (
            <Box
              sx={{
                display: { xs: 'none', sm: 'flex' },
                backgroundColor: '#eaf2ff',
                borderRadius: '10px',
                padding: '4px',
              }}
            >
              {tabs.map((tab, idx) => {
                const tabKey = tab.toLowerCase().replace(/\s/g, '-');

                return (
                  <Button
                    key={idx}
                    onClick={() => onTabChange(tabKey)}
                    sx={{
                      padding: '6px 16px',
                      borderRadius: '8px',
                      fontSize: '18px',
                      fontWeight: 700,
                      textTransform: 'none',
                      color: activeTab === tabKey ? '#1e3a8a' : '#5b6b82',
                      backgroundColor: activeTab === tabKey ? '#ffffff' : 'transparent',
                      boxShadow:
                        activeTab === tabKey
                          ? '0 2px 6px rgba(37, 99, 235, 0.15)'
                          : 'none',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {tab}
                  </Button>
                );
              })}
            </Box>
          )}

          {/* FY Selector */}
          {fy && (
            <Select
              value={fy}
              onChange={(e) => onFYChange(e.target.value)}
              sx={{
                fontSize: '13px',
                borderRadius: '8px',
                backgroundColor: '#ffffff',
                boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
              }}
            >
              <MenuItem value="2026">FY 2025–26</MenuItem>
              <MenuItem value="2025">FY 2024–25</MenuItem>
              <MenuItem value="2024">FY 2023–24</MenuItem>
              <MenuItem value="2023">FY 2022–23</MenuItem>
            </Select>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
