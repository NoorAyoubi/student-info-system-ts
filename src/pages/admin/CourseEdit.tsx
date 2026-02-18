import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  LinearProgress,
  Alert,
  IconButton,
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { courseService } from "../../services/firestore/courseService";

interface Course {
  id?: string;
  code: string;
  name: string;
  status: string;
  credits?: number;
  department?: string;
}

export default function CoursesAdmin() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Course | null>(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  // ✅ Fetch courses from Firestore
  useEffect(() => {
    fetchCourses();
  }, []);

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

  const handleAdd = () => {
    setEditing({ code: "", name: "", status: "Active" });
    setOpen(true);
  };

  const handleEdit = (course: Course) => {
    setEditing(course);
    setOpen(true);
  };

  // ✅ Direct Link - View course details
  const handleViewDetails = (courseId: string) => {
    navigate(`/admin/courses/${courseId}`);
  };

  const handleSave = async () => {
    if (!editing) return;

    // ✅ Validation
    if (!editing.code || !editing.name || !editing.status) {
      setError("All fields are required");
      return;
    }

    try {
      setSaving(true);
      setError(null);

      if (editing.id) {
        // ✅ Update existing course in Firestore
        await courseService.updateCourse(editing.id, editing);
      } else {
        // ✅ Add new course to Firestore
        await courseService.addCourse(editing);
      }

      await fetchCourses(); // Refresh list
      setOpen(false);
    } catch (err) {
      setError("Failed to save course");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  // ✅ Delete course
  const handleDelete = async (courseId: string) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      setLoading(true);
      await courseService.deleteCourse(courseId);
      await fetchCourses(); // Refresh list
    } catch (err) {
      setError("Failed to delete course");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Loading indicator
  if (loading && courses.length === 0) {
    return <LinearProgress />;
  }

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Courses Management
      </Typography>

      {/* ✅ Error message */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Button
        variant="contained"
        color="primary"
        onClick={handleAdd}
        sx={{ mb: 2 }}
      >
        Add Course
      </Button>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Code</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Credits</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {courses.map((course) => (
              <TableRow key={course.id}>
                {" "}
                {/* ✅ Using Firestore ID */}
                <TableCell>{course.code}</TableCell>
                <TableCell>{course.name}</TableCell>
                <TableCell>{course.status}</TableCell>
                <TableCell>{course.credits || "-"}</TableCell>
                <TableCell align="right">
                  <IconButton
                    size="small"
                    color="info"
                    onClick={() => handleViewDetails(course.id!)}
                    title="View Details"
                  >
                    <ViewIcon />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="primary"
                    onClick={() => handleEdit(course)}
                    title="Edit"
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => handleDelete(course.id!)}
                    title="Delete"
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}

            {courses.length === 0 && !loading && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  <Typography variant="body2" color="text.secondary" py={2}>
                    No courses found. Click "Add Course" to create one.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>

      {/* Add/Edit Dialog */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {editing?.id ? "Edit Course" : "Add New Course"}
        </DialogTitle>
        <DialogContent>
          <TextField
            label="Course Code"
            fullWidth
            margin="dense"
            value={editing?.code || ""}
            onChange={(e) => setEditing({ ...editing!, code: e.target.value })}
            disabled={!!editing?.id} // Disable code edit for existing courses
            required
          />
          <TextField
            label="Course Name"
            fullWidth
            margin="dense"
            value={editing?.name || ""}
            onChange={(e) => setEditing({ ...editing!, name: e.target.value })}
            required
          />
          <TextField
            label="Credits"
            type="number"
            fullWidth
            margin="dense"
            value={editing?.credits || ""}
            onChange={(e) =>
              setEditing({
                ...editing!,
                credits: parseInt(e.target.value) || 0,
              })
            }
          />
          <TextField
            label="Department"
            fullWidth
            margin="dense"
            value={editing?.department || ""}
            onChange={(e) =>
              setEditing({ ...editing!, department: e.target.value })
            }
          />
          <TextField
            label="Status"
            fullWidth
            margin="dense"
            value={editing?.status || ""}
            onChange={(e) =>
              setEditing({ ...editing!, status: e.target.value })
            }
            required
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} disabled={saving}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
