"use client";
import { usePathname } from "next/navigation";
import Navbar from "@/components/navbar";

export default function NavbarGloble({ children }) {
  const pathname = usePathname();

  const hideNavbarPaths = [
    "/dashboard",
    "/dashboard/submit-questions",
    "/dashboard/questions-received",
    "/dashboard/solved-questions",
    "/dashboard/unsolved-questions",
    "/dashboard/instructor-details",
    "/dashboard/students-details",
    "/dashboard/students-reports",
     "/student-panel",
    "/student-panel/submit-questions",
    "/student-panel/questions-received",
    "/student-panel/solved-questions",
    "/student-panel/unsolved-questions",
    "/student-panel/instructor-details",
    "/student-panel/students-details",
    "/student-panel/instructor-reports",
  ];

  return (
    <div>
      {!hideNavbarPaths.includes(pathname) && <Navbar />}

      {children}
    </div>
  );
}
