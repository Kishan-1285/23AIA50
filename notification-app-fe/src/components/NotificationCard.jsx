import {
  Card,
  CardContent,
  Chip,
  Typography,
  Stack,
} from "@mui/material";

export function NotificationCard({ notification }) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
        >
          <Typography variant="h6">
            {notification.Message}
          </Typography>

          <Chip label={notification.Type} />
        </Stack>

        <Typography mt={1}>
          {notification.Timestamp}
        </Typography>
      </CardContent>
    </Card>
  );
}