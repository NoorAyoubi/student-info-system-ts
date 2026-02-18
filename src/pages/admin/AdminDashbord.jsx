import { Typography, Stack } from "@mui/material";

export default function AdminDashboard() {
  return (
    <Stack spacing={2}>
      <Typography variant="h4">Admin Dashboard</Typography>
      <Typography>Welcome to the admin control panel</Typography>
      <Typography variant="body2" color="text.secondary">
        Use the sidebar menu to navigate
      </Typography>
    </Stack>
  );
}
