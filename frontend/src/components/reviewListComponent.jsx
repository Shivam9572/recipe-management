import * as React from "react";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Typography,
  Rating,
  Stack,
  Divider
} from "@mui/material";

export default function ReviewListComponent({ data }) {
  return (
    <Card
      sx={{
        mb: 2,
        borderRadius: 3,
        boxShadow: 3,
        p: 1,
      }}
    >
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="flex-start">
          
          {/* Avatar */}
          <Avatar
            alt={data["user.name"]}
            src="/static/images/avatar/1.jpg"
            sx={{ width: 50, height: 50 }}
          />

          {/* Review Content */}
          <Box sx={{ flex: 1 }}>
            
            {/* Name + Rating */}
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography variant="h6" fontWeight="600">
                {data["user.name"]}
              </Typography>

              <Rating
                value={data.rating || 4}
                readOnly
                size="small"
              />
            </Stack>

            {/* Date (optional) */}
            <Typography variant="caption" color="text.secondary">
              {new Date(data.createdAt).toLocaleDateString()}
            </Typography>

            <Divider sx={{ my: 1 }} />

            {/* Comment */}
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.6,
                color: "#444",
              }}
            >
              {data.comment}
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}