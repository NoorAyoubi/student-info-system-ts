import { useEffect, useState } from "react";
import {
  Typography,
  List,
  ListItem,
  ListItemText,
  LinearProgress,
  Alert,
  Container,
  Box,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; // ✅ Import useAuth

// ✅ Correct path - removed /firestore/
import { messageService } from "../../services/messageService";
import { Message } from "../../models/Message";

export default function UserHome() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { user } = useAuth(); // ✅ Get current user

  useEffect(() => {
    // ✅ Log user for debugging
    console.log("👤 UserHome - User:", user);

    const fetchMessages = async () => {
      try {
        setLoading(true);
        const data = await messageService.getAllMessages();
        setMessages(data);
        setError(null);
      } catch (err) {
        setError("Failed to load messages");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [user]); // ✅ Add user as dependency

  const handleMessageClick = (messageId: string) => {
    navigate(`/user/messages/${messageId}`);
  };

  if (loading) {
    return <LinearProgress />;
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        <Box mb={3}>
          <Typography variant="h4" gutterBottom>
            Welcome to the Home Page
          </Typography>
          {user ? (
            <Typography variant="h6" color="primary">
              Welcome {user.email || "User"}
            </Typography>
          ) : (
            <Typography variant="h6" color="text.secondary">
              Welcome Guest - Please login for more
            </Typography>
          )}
        </Box>

        <Typography variant="h5" gutterBottom>
          Important Messages
        </Typography>

        <List>
          {messages.map((message) => (
            <ListItem
              key={message.id}
              divider
              onClick={() => handleMessageClick(message.id)}
              sx={{
                cursor: "pointer",
                "&:hover": {
                  backgroundColor: "#f5f5f5",
                },
              }}
            >
              <ListItemText
                primary={message.title}
                secondary={message.content}
                primaryTypographyProps={{
                  fontWeight: "bold",
                }}
              />
            </ListItem>
          ))}

          {messages.length === 0 && (
            <ListItem>
              <ListItemText
                primary="No messages available"
                secondary="Check back later for updates"
              />
            </ListItem>
          )}
        </List>
      </Paper>
    </Container>
  );
}
