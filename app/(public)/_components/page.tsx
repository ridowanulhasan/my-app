import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  Infinity as InfinityIcon,
  MonitorPlay,
  Play,
  Sparkles,
  Star,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CourseGrid } from "./CourseGrid";
import { Navbar } from "./Navbar";

const FEATURES = [
  {
    icon: MonitorPlay,
    title: "Studio-Grade 1080p Video",
    description:
      "Crystal-clear screen recordings, zero fluff, and chaptered lessons you can watch at your own pace.",
  },
  {
    icon: Code2,
    title: "Hands-On Real Projects",
    description:
      "Every course includes downloadable starter repos, source code, and production-ready capstone builds.",
  },
  {
    icon: InfinityIcon,
    title: "Lifetime Access & Updates",
    description:
      "Pay once and keep access forever—including every future curriculum update and bonus lesson.",
  },
  {
    icon: Award,
    title: "Verified Certificates",
    description:
      "Earn a shareable certificate of completion to showcase your verified skills on LinkedIn and resumes.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Choose your track",
    description:
      "Browse curated video courses across web development, UI/UX design, and AI engineering.",
  },
  {
    step: "02",
    title: "Watch & build along",
    description:
      "Follow concise HD video lessons with downloadable codebases and step-by-step exercises.",
  },
  {
    step: "03",
    title: "Ship & get certified",
    description:
      "Complete the final project, unlock your certificate, and level up your portfolio.",
  },
];

const TESTIMONIALS = [
  {
    name: "Aisha Rahman",
    role: "Frontend Developer",
    quote:
      "The Next.js course helped me go from tutorial hell to shipping my first full-stack SaaS in three weeks.",
  },
  {
    name: "Liam O'Connor",
    role: "Product Designer",
    quote:
      "Every video is tightly edited and practical. Learning Tailwind alongside Figma completely changed my workflow.",
  },
  {
    name: "Priya Nair",
    role: "Software Engineer",
    quote:
      "Worth every dollar. Having lifetime access to updated lessons saved me hours when migrating projects.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
            <div className="space-y-6">
              <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs">
                <Sparkles className="size-3.5" />
                New: Next.js 16 & AI Engineering Track
              </Badge>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Master modern tech skills with{" "}
                <span className="text-primary">HD video courses</span>
              </h1>

              <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
                Learn directly from industry practitioners through structured,
                project-based video lessons. Buy once, learn at your own pace,
                and keep lifetime access.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#courses"
                  className={buttonVariants({ size: "lg", className: "gap-2" })}
                >
                  Browse Courses
                  <ArrowRight className="size-4" />
                </a>
                <Link
                  href="/login"
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                  })}
                >
                  Create Free Account
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t pt-6 sm:max-w-md">
                <div>
                  <p className="text-2xl font-bold">12k+</p>
                  <p className="text-xs text-muted-foreground">Active Students</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">4.9/5</p>
                  <p className="text-xs text-muted-foreground">Course Rating</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">45+</p>
                  <p className="text-xs text-muted-foreground">Video Courses</p>
                </div>
              </div>
            </div>

            {/* Video Course Player Preview Card */}
            <div className="relative">
              <Card className="overflow-hidden border shadow-xl">
                <div className="relative flex aspect-video flex-col justify-between bg-linear-to-br from-zinc-900 via-zinc-800 to-zinc-950 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-white/15 text-white hover:bg-white/20">
                      Preview Lesson • 08:42
                    </Badge>
                    <span className="rounded-md bg-black/40 px-2.5 py-1 text-xs font-medium text-zinc-200">
                      1080p HD
                    </span>
                  </div>

                  <div className="my-auto flex flex-col items-center gap-3 text-center">
                    <Link
                      href="#courses"
                      aria-label="Preview featured video courses"
                      className="flex size-16 items-center justify-center rounded-full bg-white text-zinc-950 shadow-lg transition-transform hover:scale-105"
                    >
                      <Play className="ml-1 size-7 fill-current" />
                    </Link>
                    <p className="text-sm font-medium text-zinc-200">
                      Lesson 04: Building Authentication & Protected Routes
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                      <div className="h-full w-2/3 rounded-full bg-white" />
                    </div>
                    <div className="flex justify-between text-xs text-zinc-300">
                      <span>Full-Stack Next.js 16 Mastery</span>
                      <span>65% completed</span>
                    </div>
                  </div>
                </div>

                <CardContent className="flex items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="size-4 text-emerald-500" />
                    <span>Includes source code & lifetime updates</span>
                  </div>
                  <Link
                    href="/login"
                    className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Start watching
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Courses Catalog Section */}
        <section id="courses" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <Badge variant="outline" className="mb-3">
              Course Catalog
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Explore our top-selling video courses
            </h2>
            <p className="mt-3 text-muted-foreground">
              Every course is designed to take you from fundamentals to
              real-world deployment with clear, bite-sized video modules.
            </p>
          </div>

          <CourseGrid />
        </section>

        {/* Features Section */}
        <section id="features" className="border-y bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <Badge variant="outline" className="mb-3">
                Why LearnFlow
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Everything you need to learn faster
              </h2>
              <p className="mt-3 text-muted-foreground">
                No bloated subscriptions or outdated slides—just focused video
                instruction built for busy students and developers.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map((feature) => (
                <Card key={feature.title} className="bg-card">
                  <CardHeader>
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <feature.icon className="size-5" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription className="pt-1">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Badge variant="outline" className="mb-3">
              Simple Process
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Start learning in minutes
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {STEPS.map((item) => (
              <Card key={item.step} className="relative overflow-hidden">
                <CardHeader>
                  <span className="text-3xl font-bold text-primary/25">
                    {item.step}
                  </span>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                  <CardDescription className="pt-1 text-sm">
                    {item.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="border-t bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <Badge variant="outline" className="mb-3">
                Student Stories
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Loved by thousands of learners
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((review) => (
                <Card key={review.name}>
                  <CardHeader className="pb-3">
                    <div className="flex gap-1 text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="size-4 fill-current" />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                    <div>
                      <p className="text-sm font-semibold">{review.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {review.role}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="flex flex-col items-center justify-between gap-6 p-8 text-center md:flex-row md:p-12 md:text-left">
              <div className="max-w-xl space-y-2">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Ready to start your next course?
                </h2>
                <p className="text-sm text-primary-foreground/80 sm:text-base">
                  Sign in with GitHub or your email in seconds and unlock
                  instant access to our video library.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/login"
                  className={buttonVariants({
                    variant: "secondary",
                    size: "lg",
                  })}
                >
                  Get Started Free
                </Link>
                <a
                  href="#courses"
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className:
                      "border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
                  })}
                >
                  View Courses
                </a>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-background">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p className="font-medium text-foreground">
            LearnFlow &copy; 2026
          </p>
          <div className="flex items-center gap-6">
            <a href="#courses" className="hover:text-foreground">
              Courses
            </a>
            <a href="#features" className="hover:text-foreground">
              Features
            </a>
            <Link href="/login" className="hover:text-foreground">
              Sign in
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
