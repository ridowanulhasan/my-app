import { Suspense } from "react";
import { adminGetCourses } from "@/app/data/admin/admin-get-courses";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { AdminCourseCard } from "./_components/AdminCourseCard";

async function CoursesList() {
    const data = await adminGetCourses();

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-7">
            {data.map((course) => (
                <AdminCourseCard key={course.id} data={course} />
            ))}
        </div>
    );
}

function CoursesListSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-7">
            {Array.from({ length: 4 }).map((_, index) => (
                <div
                    key={index}
                    className="h-72 animate-pulse rounded-xl border bg-muted/40"
                />
            ))}
        </div>
    );
}

export default function CoursesPage() {
    return (
        <>
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Your Courses</h1>

                <Link className={buttonVariants()} href="/admin/courses/create">
                    Create Course
                </Link>
            </div>

            <Suspense fallback={<CoursesListSkeleton />}>
                <CoursesList />
            </Suspense>
        </>
    );
}
