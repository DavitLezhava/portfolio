import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/lib/data";

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

interface ProjectPageProps {
    params: Promise<{ slug: string }>;
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params; // same as const slug = (await params).slug
    const project = getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    return (
        <div className="mt-8 border border-zinc-800 bg-zinc-900/40 p-8">
            <div className="flex items-center justify-between font-mono text-xs text-emerald-400">
                <span>CATEGORY // {project.category.toUpperCase()}</span>
                <span>YEAR // {project.year}</span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {project.title}
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-zinc-300">
                {project.summary}
            </p>

            <div className="mt-8 border-t border-zinc-800 pt-6">
                <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    Technologies &amp; Stack
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="border border-zinc-700 bg-zinc-800/60 px-3 py-1 font-mono text-xs text-zinc-200"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {project.link && (
                <div className="mt-8">
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-emerald-400 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-950 hover:bg-emerald-300 transition-colors"
                    >
                        View Source / Live Deployment ↗
                    </a>
                </div>
            )}
        </div>
    );
}

export default function ProjectDefaultPage({ params }: ProjectPageProps) {
    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100">
            <main className="mx-auto max-w-3xl px-6 py-16 md:py-24">
                <Link
                    href="/"
                    className="font-mono text-xs text-zinc-400 hover:text-emerald-400 transition-colors"
                >
                    ← BACK TO INDEX
                </Link>

                <Suspense fallback={<div className="mt-8 h-64 animate-pulse border border-zinc-800 bg-zinc-900/40" />}>
                    <ProjectContent params={params} />
                </Suspense>
            </main>
        </div>
    );
}