import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
} from "@mui/material";

export function NotificationCard({ notification }) {
  return (
    <Card>
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          mb={1}
        >
          <Typography variant="h6">
            {notification.type}
          </Typography>

          <Chip
            label={notification.type}
            color="primary"
            size="small"
          />
        </Stack>

        <Typography>
          {notification.message}
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
        >
          {notification.timestamp}
        </Typography>
      </CardContent>
    </Card>
  );
}