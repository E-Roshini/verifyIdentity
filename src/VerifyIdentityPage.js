import React from "react";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
} from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { InputAdornment } from "@mui/material";
import Tooltip from "@mui/material/Tooltip";

export default function VerifyIdentityPage() {
  return (
    <Box
      sx={{
        height: "100vh", 
        display: "flex",
        flexDirection: "column",
        bgcolor: "#f9f9f9",
      }}
    >
      {/* Top OneDrive Blue Bar */}
      <Box
        sx={{
          height: "50px",
          bgcolor: "#0078d4",
          display: "flex",
          alignItems: "center",
          paddingLeft: 2,
          flexShrink: 0, 
        }}
      >
        <Typography variant="h6" sx={{ color: "white" }}>
          OneDrive
        </Typography>
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          flex: 1, 
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden", 
        }}
      >
        {/* Microsoft Logo + Text */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 5,
          }}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
            alt="Microsoft Logo"
            style={{ width: 20 }}
          />
          <Typography
            variant="body1"
            sx={{ fontWeight: "bold", color: "gray", fontSize: "20" }}
          >
            Microsoft
          </Typography>
        </Box>

        <Container maxWidth="xs">
          <Paper elevation={3} sx={{ p: 0, borderRadius: 1 }}>
            {/* Grey Title Box */}
            <Box
              sx={{
                bgcolor: "#f0f0f0",
                p: 2,
                borderTopLeftRadius: 12,
                borderTopRightRadius: 12,
              }}
            >
              <Typography variant="h6" align="center">
                Verify Your Identity
              </Typography>
            </Box>

            {/* Content Section */}
            <Box sx={{ p: 3, textAlign: "left" }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                You’ve received a secure link to:
              </Typography>
              <Typography color="black" sx={{ mb: 4, textAlign: "center" }}>
                Screenshot 2025-08-25 195625.png
              </Typography>

              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                To open this secure link, we’ll need you to enter the email that
                this item was shared to.
              </Typography>

              {/* Input */}
              <TextField
                fullWidth
                label="Enter email"
                variant="outlined"
                size="small"
                sx={{ mb: 3 }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <Tooltip title="Enter your mail id" arrow>
                        <InfoOutlinedIcon
                          sx={{ color: "gray", cursor: "pointer" }}
                        />
                      </Tooltip>
                    </InputAdornment>
                  ),
                }}
              />

              {/* Button */}
              <Button
                fullWidth
                variant="contained"
                sx={{
                  bgcolor: "#0078d4",
                  textTransform: "none",
                  fontWeight: "bold",
                  ":hover": { bgcolor: "#005a9e" },
                  mb: 2,
                }}
              >
                Next
              </Button>

              {/* Footer note */}
              <Typography
                variant="caption"
                color="text.secondary"
                align="justify"
                sx={{
                  display: "block",
                  lineHeight: 1.4,
                  fontSize: "0.7rem",
                }}
              >
                By clicking Next you allow Cytrust Intelligence Private Limited
                to use your email address in accordance with their privacy
                statement. Cytrust Intelligence Private Limited has not provided
                links to their terms for you to review.
              </Typography>
            </Box>
          </Paper>
          <Typography
            variant="caption"
            color="text.secondary"
            align="center"
            sx={{ display: "block", mt: 3 }}
          >
            {" "}
            © 2025 Microsoft · Privacy & Cookies{" "}
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
