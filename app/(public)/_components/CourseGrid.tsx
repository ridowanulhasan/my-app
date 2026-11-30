"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Clock, Play, Star, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Category = "All" | "Web Development" | "UI/UX Design" | "AI & Data";

type Course = {
  id: string;
  title: string;
  description: string;
  category: Exclude<Category, "All">;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  lessons: number;
  rating: number;
  students: string;
  instructor: string;
  price: number;
  originalPrice: number;
  accent: string;
}

const COURSES: Course[] = [
  {
    id: "nextjs-fullstack",
    title: "Full-Stack Next.js 16 & Prisma Mastery",
    description:
      "Build and deploy production SaaS apps with App Router, Server Actions, Better Auth, and PostgreSQL.",
    category: "Web Development",
    level: "Intermediate",
    duration: "14h 20m",
    lessons: 48,
    rating: 4.9,
    students: "3,420",
    instructor: "Alex Rivera",
    price: 59,
    originalPrice: 129,
    accent: "from-blue-600/20 via-indigo-500/10 to-transparent",
  },
  {
    id: "typescript-patterns",
    title: "Modern TypeScript & Clean Architecture",
    description:
      "Write type-safe, maintainable frontend and backend code using generics, inferred types, and real-world patterns.",
    category: "Web Development",
    level: "Intermediate",
    duration: "9h 45m",
    lessons: 32,
    rating: 4.8,
    students: "2,180",
    instructor: "Maya Lin",
    price: 49,
    originalPrice: 99,
    accent: "from-emerald-600/20 via-teal-500/10 to-transparent",
  },
  {
    id: "ui-design-systems",
    title: "Design Systems with Figma & Tailwind CSS",
    description:
      "Turn high-converting Figma prototypes into accessible, responsive component libraries with dark mode support.",
    category: "UI/UX Design",
    level: "Beginner",
    duration: "11h 10m",
    lessons: 36,
    rating: 4.9,
    students: "2,890",
    instructor: "Sofia Patel",
    price: 45,
    originalPrice: 89,
    accent: "from-purple-600/20 via-pink-500/10 to-transparent",
  },
  {
    id: "ai-web-apps",
    title: "Building AI-Powered Web Apps",
    description:
      "Integrate streaming LLM responses, RAG pipelines, and tool-calling agents into modern web applications.",
    category: "AI & Data",
    level: "Advanced",
    duration: "12h 50m",
    lessons: 41,
    rating: 5.0,
    students: "1,950",
    instructor: "Daniel Kim",
    price: 69,
    originalPrice: 149,
    accent: "from-amber-600/20 via-orange-500/10 to-transparent",
  },
  {
    id: "react-animations",
    title: "Interactive UI & Motion for React",
    description:
      "Craft fluid micro-interactions, page transitions, and responsive layouts that feel native on every device.",
    category: "UI/UX Design",
    level: "Intermediate",
    duration: "8h 15m",
    lessons: 27,
    rating: 4.8,
    students: "1,410",
    instructor: "Chloe Bennett",
    price: 39,
    originalPrice: 79,
    accent: "from-rose-600/20 via-red-500/10 to-transparent",
  },
  {
    id: "python-data-eng",
    title: "Python & SQL for Data Engineering",
    description:
      "Master ETL workflows, analytical SQL queries, and automated data pipelines from scratch.",
    category: "AI & Data",
    level: "Beginner",
    duration: "15h 05m",
    lessons: 52,
    rating: 4.9,
    students: "2,640",
    instructor: "Marcus Vance",
    price: 54,
    originalPrice: 119,
    accent: "from-cyan-600/20 via-sky-500/10 to-transparent",
  },
];

const CATEGORIES: Category[] = [
  "All",
  "Web Development",
  "UI/UX Design",
  "AI & Data",
];

export function CourseGrid() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  const filteredCourses =
    selectedCategory === "All"
      ? COURSES
      : COURSES.filter((course) => course.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className="rounded-full"
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course) => (
          <Card
            key={course.id}
            className="group flex flex-col justify-between overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <div>
              {/* Video Thumbnail Preview */}
              <div
                className={`relative flex h-44 items-center justify-center border-b bg-gradient-to-br ${course.accent} bg-muted/40 p-6`}
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm ring-1 ring-border transition-transform duration-200 group-hover:scale-110">
                  <Play className="ml-0.5 size-5 fill-current" />
                </div>
                <Badge
                  variant="secondary"
                  className="absolute top-3 left-3 font-medium"
                >
                  {course.category}
                </Badge>
                <Badge
                  variant="outline"
                  className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm"
                >
                  {course.level}
                </Badge>
                <div className="absolute right-3 bottom-3 flex items-center gap-1 rounded-md bg-background/85 px-2 py-1 text-xs font-medium backdrop-blur-sm">
                  <Clock className="size-3.5 text-muted-foreground" />
                  <span>{course.duration}</span>
                </div>
              </div>

              <CardHeader className="pb-3">
                <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1 font-medium text-foreground">
                    <Star className="size-3.5 fill-amber-500 text-amber-500" />
                    {course.rating.toFixed(1)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="size-3.5" />
                    {course.students} students
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="size-3.5" />
                    {course.lessons} lessons
                  </span>
                </div>
                <CardTitle className="line-clamp-2 text-lg leading-snug">
                  {course.title}
                </CardTitle>
                <CardDescription className="line-clamp-2 pt-1">
                  {course.description}
                </CardDescription>
              </CardHeader>
            </div>

            <CardContent className="pt-0 pb-3">
              <p className="text-xs text-muted-foreground">
                Instructor:{" "}
                <span className="font-medium text-foreground">
                  {course.instructor}
                </span>
              </p>
            </CardContent>

            <CardFooter className="flex items-center justify-between border-t pt-4">
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold">${course.price}</span>
                <span className="text-sm text-muted-foreground line-through">
                  ${course.originalPrice}
                </span>
              </div>
              <Link
                href="/login"
                className={buttonVariants({ size: "sm" })}
              >
                Enroll Now
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
