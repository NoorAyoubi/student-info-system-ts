// src/services/storageService.ts
import { initialCourses, initialDegreeReqs } from "../data/initialData";

// خدمة التخزين الرئيسية (localStorage)
export const storageService = {
  get<T>(key: string): T[] {
    return JSON.parse(localStorage.getItem(key) || "[]");
  },

  set<T>(key: string, data: T[]) {
    localStorage.setItem(key, JSON.stringify(data));
  },

  init() {
    // קורסים
    if (!localStorage.getItem("courses")) {
      localStorage.setItem("courses", JSON.stringify(initialCourses));
    }

    // דרישות תואר
    if (!localStorage.getItem("degreeReqs")) {
      localStorage.setItem("degreeReqs", JSON.stringify(initialDegreeReqs));
    }

    console.log("✅ storageService initialized with initial data");
  },
};

// دالة initStorage المؤقتة لتجنب أي خطأ عند استدعاءها
export const initStorage = (): void => {
  console.log("⚠️ initStorage called – delegating to storageService.init()");
  storageService.init();
};

// أمثلة دوال إضافية فارغة (إذا المشروع يحتاجها)
export const uploadFile = async (file: File): Promise<string> => {
  console.log("⚠️ uploadFile called – placeholder function");
  return "dummy-url";
};

export const getFile = async (path: string): Promise<File | null> => {
  console.log("⚠️ getFile called – placeholder function");
  return null;
};
