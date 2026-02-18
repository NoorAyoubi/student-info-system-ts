import { useEffect, useState } from "react";
import {
  Typography,
  List,
  ListItem,
  ListItemText,
  LinearProgress,
  Alert,
  Container,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Course } from "../../models/Course";
import { courseService } from "../../services/firestore/courseService";

export default function CoursesUser() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const data = await courseService.getAllCourses();
        setCourses(data);
        setError(null);
      } catch (err) {
        setError("Failed to load courses");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const handleCourseClick = (courseId: string) => {
    navigate(`/user/courses/${courseId}`); // Direct Link with ID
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
        My Courses
      </Typography>

      <List>
        {courses.map((course) => (
          <ListItem
            key={course.id}
            divider
            onClick={() => handleCourseClick(course.id)}
            sx={{ cursor: "pointer" }}
          >
            <ListItemText
              primary={course.name}
              secondary={`Code: ${course.code} | Credits: ${course.credits}`}
            />
            <Button variant="outlined" size="small">
              View Details
            </Button>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
