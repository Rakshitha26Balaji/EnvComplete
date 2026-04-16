import React, { useState } from 'react';
import {
  Box,
  Button,
  Stack,
  Typography,
  Drawer,
  Collapse,
  alpha,
} from '@mui/material';
import {
  DashboardRounded,
  DescriptionRounded,
  AssessmentRounded,
  AssignmentRounded,
  ExpandMoreRounded,
  ChevronRightRounded,
} from '@mui/icons-material';

const navItems = [
  {
    section: 'Sections',
    id: 'modules-group',
    items: [
      { id: 'monthlyReports', label: 'Tender Summary', icon: AssignmentRounded, defaultTab: 'domestic' },
    ],
  },
  {
    section: 'Analytics',
    id: 'analytics-group',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: DashboardRounded, defaultTab: 'overview' },
      { id: 'reports', label: 'Monthly Analysis', icon: DescriptionRounded, defaultTab: 'null' },
      { id: 'yearly', label: 'Yearly Analysis', icon: AssessmentRounded, defaultTab: 'null' },
    ],
  },
];

export default function Sidebar({ activeSection, onSectionChange, mobileOpen, onMobileClose }) {
  // Keep track of which sections are expanded
  const [expandedGroups, setExpandedGroups] = useState({ 'modules-group': true, 'analytics-group': true });

  const toggleGroup = (id) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const drawerContent = (
    <Box
      sx={{
        width: 260, // Slightly wider for better breathing room
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRight: '1px solid #F0F2F5',
      }}
    >
      {/* Branding Area */}
      <Box sx={{ p: 3, mb: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 800, color: '#1A2027', letterSpacing: '-0.5px' }}>
          Menu<span style={{ color: '#2563eb' }}></span>
        </Typography>
      </Box>

      <Stack sx={{ flex: 1, px: 2, overflowY: 'auto', gap: 0.5 }}>
        {navItems.map((group) => {
          const isExpanded = expandedGroups[group.id];
          
          return (
            <Box key={group.id} sx={{ mb: 1 }}>
              {/* Header / Toggle Button */}
              <Button
                onClick={() => toggleGroup(group.id)}
                fullWidth
                endIcon={
                  isExpanded ? 
                  <ExpandMoreRounded sx={{ fontSize: 18, color: '#94a3b8' }} /> : 
                  <ChevronRightRounded sx={{ fontSize: 18, color: '#94a3b8' }} />
                }
                sx={{
                  justifyContent: 'space-between',
                  px: 1.5,
                  py: 1,
                  textTransform: 'none',
                  color: '#2563eb',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  letterSpacing: '0.05rem',
                  '&:hover': { backgroundColor: 'transparent', color: '#1e293b' },
                }}
              >
                {group.section.toUpperCase()}
              </Button>

              <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                <Stack spacing={0.5} sx={{ mt: 0.5 }}>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeSection === item.id;

                    return (
                      <Button
                        key={item.id}
                        onClick={() => {
                          onSectionChange(item);
                          if (mobileOpen) onMobileClose();
                        }}
                        startIcon={<Icon sx={{ fontSize: 20 }} />}
                        sx={{
                          justifyContent: 'flex-start',
                          textTransform: 'none',
                          px: 2,
                          py: 1.2,
                          borderRadius: '12px',
                          fontSize: '0.875rem',
                          fontWeight: isActive ? 700 : 600,
                          color: isActive ? '#2563eb' : '#475569',
                          backgroundColor: isActive ? alpha('#2563eb', 0.08) : 'transparent',
                          transition: 'all 0.2s ease-in-out',
                          position: 'relative',
                          '&:hover': {
                            backgroundColor: isActive ? alpha('#2563eb', 0.12) : '#F8FAFC',
                            transform: 'translateX(4px)',
                          },
                          // Active Indicator Pill
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            left: 0,
                            height: isActive ? '20px' : '0px',
                            width: '4px',
                            borderRadius: '0 4px 4px 0',
                            backgroundColor: '#2563eb',
                            transition: 'all 0.3s ease',
                          }
                        }}
                      >
                        <span style={{ flex: 1, textAlign: 'left' }}>{item.label}</span>
                      </Button>
                    );
                  })}
                </Stack>
              </Collapse>
            </Box>
          );
        })}
      </Stack>

      {/* Footer / User Profile Placeholder */}
      {/* <Box sx={{ p: 2, borderTop: '1px solid #F0F2F5' }}>
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 2, 
          p: 1.5, 
          borderRadius: '12px',
          bgcolor: '#F8FAFC' 
        }}>
          <Box sx={{ width: 22, height: 22, borderRadius: '8px', bgcolor: '#2563eb' }} />
          <Box>
            <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>Admin User</Typography>
            <Typography sx={{ fontSize: '10px', color: '#64748b' }}>Premium Plan</Typography>
          </Box>
        </Box>
      </Box> */}
    </Box>
  );

  return (
    <>
      {/* Desktop Drawer */}
      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          width: 260,
          position: 'sticky',
          top: 0,
          height: '100vh',
        }}
      >
        {drawerContent}
      </Box>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={onMobileClose}
        PaperProps={{ sx: { border: 'none' } }}
        sx={{ display: { xs: 'block', md: 'none' } }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}