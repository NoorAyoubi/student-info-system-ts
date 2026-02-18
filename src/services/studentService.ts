// src/services/studentService.ts
// 🚫 No Firebase - Using Mock Data

import { Student } from "../../models/Student";

// ============ MOCK DATA ============
const MOCK_STUDENTS: Student[] = [
  {
    id: "1",
    name: "Ahmed Mohammed",
    email: "ahmed@example.com",
    status: "Active",
    studentId: "STU001",
    age: 20,
    phone: "+966 50 123 4567",
    course: "Computer Science",
    enrolledAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Sara Ahmed",
    email: "sara@example.com",
    status: "Active",
    studentId: "STU002",
    age: 22,
    phone: "+966 55 987 6543",
    course: "Business Administration",
    enrolledAt: "2024-02-01",
  },
  {
    id: "3",
    name: "Mohammed Ali",
    email: "mohamed@example.com",
    status: "Inactive",
    studentId: "STU003",
    age: 21,
    phone: "+966 54 456 7890",
    course: "Engineering",
    enrolledAt: "2024-01-20",
  },
  {
    id: "4",
    name: "Fatima Hassan",
    email: "fatima@example.com",
    status: "Active",
    studentId: "STU004",
    age: 23,
    phone: "+966 56 234 5678",
    course: "Medicine",
    enrolledAt: "2024-02-10",
  },
];

// Helper function to simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper function to generate new ID
const generateId = (): string => {
  return `mock_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// ============ SERVICE FUNCTIONS ============

// Get all students with error handling
export const getStudents = async (): Promise<Student[]> => {
  console.log("📚 Fetching all students from mock service...");

  try {
    // Simulate network delay
    await delay(800);

    // Return a copy of the array to avoid accidental mutations
    return [...MOCK_STUDENTS];
  } catch (err) {
    console.error("❌ Failed to fetch students:", err);
    throw new Error("Could not load students. Please try again later.");
  }
};

// Get student by ID with error handling
export const getStudentById = async (id: string): Promise<Student | null> => {
  console.log(`🔍 Fetching student with ID: ${id} from mock service...`);

  try {
    await delay(500);

    const student = MOCK_STUDENTS.find((s) => s.id === id);

    if (!student) {
      console.log(`Student with ID ${id} not found`);
      return null;
    }

    return { ...student };
  } catch (err) {
    console.error(`❌ Failed to fetch student ${id}:`, err);
    throw new Error("Could not load student details. Please try again later.");
  }
};

// Add new student with error handling
export const addStudent = async (
  student: Omit<Student, "id">,
): Promise<string> => {
  console.log("➕ Adding new student to mock service...");
  console.log("Data received:", student);

  try {
    // Validate required fields
    if (!student.name || !student.email) {
      throw new Error("Name and email are required fields");
    }

    await delay(1000);

    // Generate new ID
    const newId = generateId();

    // Create new student with ID
    const newStudent: Student = {
      id: newId,
      ...student,
      studentId: student.studentId || `STU${MOCK_STUDENTS.length + 1}`,
      createdAt: new Date().toISOString(),
    };

    // Add to mock array
    MOCK_STUDENTS.push(newStudent);

    console.log(`✅ Student added with ID: ${newId}`);
    console.log("New student:", newStudent);

    return newId;
  } catch (err) {
    console.error("❌ Failed to add student:", err);
    throw new Error("Could not add student. Please try again later.");
  }
};

// Update student with error handling
export const updateStudent = async (
  id: string,
  student: Partial<Student>,
): Promise<void> => {
  console.log(`✏️ Updating student ${id} in mock service...`);
  console.log("Update data:", student);

  try {
    await delay(800);

    const index = MOCK_STUDENTS.findIndex((s) => s.id === id);

    if (index === -1) {
      throw new Error(`Student with ID ${id} not found`);
    }

    // Update the student
    MOCK_STUDENTS[index] = {
      ...MOCK_STUDENTS[index],
      ...student,
      updatedAt: new Date().toISOString(),
    };

    console.log(`✅ Student ${id} updated successfully`);
    console.log("Updated student:", MOCK_STUDENTS[index]);
  } catch (err) {
    console.error(`❌ Failed to update student ${id}:`, err);
    throw new Error("Could not update student. Please try again later.");
  }
};

// Delete student with error handling
export const deleteStudent = async (id: string): Promise<void> => {
  console.log(`🗑️ Deleting student ${id} from mock service...`);

  try {
    await delay(600);

    const index = MOCK_STUDENTS.findIndex((s) => s.id === id);

    if (index === -1) {
      throw new Error(`Student with ID ${id} not found`);
    }

    // Remove from array
    MOCK_STUDENTS.splice(index, 1);

    console.log(`✅ Student ${id} deleted successfully`);
  } catch (err) {
    console.error(`❌ Failed to delete student ${id}:`, err);
    throw new Error("Could not delete student. Please try again later.");
  }
};

// Get students by status
export const getStudentsByStatus = async (
  status: string,
): Promise<Student[]> => {
  console.log(`🔎 Fetching students with status: ${status}...`);

  try {
    await delay(600);

    const filtered = MOCK_STUDENTS.filter(
      (student) => student.status === status,
    );

    console.log(`Found ${filtered.length} students with status ${status}`);

    return [...filtered];
  } catch (err) {
    console.error(`❌ Failed to fetch students by status ${status}:`, err);
    throw new Error("Could not load students. Please try again later.");
  }
};

// Search students by name, email, or studentId
export const searchStudents = async (
  searchTerm: string,
): Promise<Student[]> => {
  console.log(`🔎 Searching students for: "${searchTerm}"...`);

  try {
    await delay(500);

    if (!searchTerm.trim()) {
      return [...MOCK_STUDENTS];
    }

    const term = searchTerm.toLowerCase();
    const filtered = MOCK_STUDENTS.filter(
      (student) =>
        student.name.toLowerCase().includes(term) ||
        student.email.toLowerCase().includes(term) ||
        student.studentId?.toLowerCase().includes(term) ||
        student.course?.toLowerCase().includes(term),
    );

    console.log(`Found ${filtered.length} results`);

    return [...filtered];
  } catch (err) {
    console.error("❌ Failed to search students:", err);
    throw new Error("Could not search students. Please try again later.");
  }
};

// Get students by course
export const getStudentsByCourse = async (
  course: string,
): Promise<Student[]> => {
  console.log(`📚 Fetching students in course: ${course}...`);

  try {
    await delay(600);

    const filtered = MOCK_STUDENTS.filter(
      (student) => student.course?.toLowerCase() === course.toLowerCase(),
    );

    return [...filtered];
  } catch (err) {
    console.error(`❌ Failed to fetch students by course ${course}:`, err);
    throw new Error("Could not load students. Please try again later.");
  }
};

// Optional: Reset mock data to initial state (useful for testing)
export const resetMockData = (): void => {
  console.log("🔄 Resetting mock data to initial state...");

  // Clear the array and push initial data
  MOCK_STUDENTS.length = 0;
  MOCK_STUDENTS.push(
    {
      id: "1",
      name: "Ahmed Mohammed",
      email: "ahmed@example.com",
      status: "Active",
      studentId: "STU001",
      age: 20,
      phone: "+966 50 123 4567",
      course: "Computer Science",
      enrolledAt: "2024-01-15",
    },
    {
      id: "2",
      name: "Sara Ahmed",
      email: "sara@example.com",
      status: "Active",
      studentId: "STU002",
      age: 22,
      phone: "+966 55 987 6543",
      course: "Business Administration",
      enrolledAt: "2024-02-01",
    },
    {
      id: "3",
      name: "Mohammed Ali",
      email: "mohamed@example.com",
      status: "Inactive",
      studentId: "STU003",
      age: 21,
      phone: "+966 54 456 7890",
      course: "Engineering",
      enrolledAt: "2024-01-20",
    },
    {
      id: "4",
      name: "Fatima Hassan",
      email: "fatima@example.com",
      status: "Active",
      studentId: "STU004",
      age: 23,
      phone: "+966 56 234 5678",
      course: "Medicine",
      enrolledAt: "2024-02-10",
    },
  );

  console.log(
    "✅ Mock data reset complete. Total students:",
    MOCK_STUDENTS.length,
  );
};

// Export all functions
export default {
  getStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,
  getStudentsByStatus,
  searchStudents,
  getStudentsByCourse,
  resetMockData,
};
