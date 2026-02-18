import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc, // ✅ deleteDoc
  doc,
  getDoc, // ✅ getDoc
} from "firebase/firestore";
import { db } from "../firebase"; // ✅ المسار الصحيح لموقعك
import { Course } from "../models/Course";

const collectionRef = collection(db, "courses");

// ✅ Get all courses
export const getCourses = async (): Promise<Course[]> => {
  const snapshot = await getDocs(collectionRef);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Course, "id">),
  }));
};

// ✅ Get course by ID (لـ Direct Links)
export const getCourseById = async (id: string): Promise<Course | null> => {
  const docRef = doc(db, "courses", id);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return {
      id: docSnap.id,
      ...(docSnap.data() as Omit<Course, "id">),
    };
  }
  return null;
};

// ✅ Add new course
export const addCourse = async (course: Omit<Course, "id">) => {
  await addDoc(collectionRef, course);
};

// ✅ Update course
export const updateCourse = async (id: string, course: Partial<Course>) => {
  await updateDoc(doc(db, "courses", id), course);
};

// ✅ Delete course
export const deleteCourse = async (id: string) => {
  await deleteDoc(doc(db, "courses", id));
};
