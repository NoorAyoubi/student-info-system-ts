import { useEffect, useState } from "react";
import {
  Typography,
  List,
  ListItem,
  ListItemText,
  Chip,
  LinearProgress,
  Alert,
  Container,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { DegreeRequirement } from "../../models/DegreeRequirement";
import { degreeService } from "../../services/firestore/degreeService";

export default function DegreeReqUser() {
  const [requirements, setRequirements] = useState<DegreeRequirement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRequirements = async () => {
      try {
        setLoading(true);
        const data = await degreeService.getAllRequirements();
        setRequirements(data);
        setError(null);
      } catch (err) {
        setError("Failed to load degree requirements");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRequirements();
  }, []);

  const handleRequirementClick = (reqId: string) => {
    navigate(`/user/requirements/${reqId}`); // Direct Link with ID
  };

  if (loading) {
    return <LinearProgress />;
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Degree Requirements
      </Typography>

      <List>
        {requirements.map((req) => (
          <ListItem
            key={req.id}
            divider
            onClick={() => handleRequirementClick(req.id)}
            sx={{ cursor: "pointer" }}
          >
            <ListItemText primary={req.name} />
            <Chip label={req.type} color="primary" size="small" />
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
