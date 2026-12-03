import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface LatestProjectLinkProps {
    title: string;
    href: string;
    image: string | StaticImageData;
}

export default function LatestProjectLink({ title, href, image }: LatestProjectLinkProps) {
    const isStatic = typeof image !== "string";

    return (
        <div className="flex flex-col gap-3 rounded-md font-mono border-2 border-dashed bg-card p-4">
            <div className="flex items-center justify-between">
                <span>Latest Product</span>
                <Link
                    className="flex items-center gap-1 font-sans text-md text-low-contrast-text hover:text-high-contrast-text hover:opacity-90"
                    href={href}
                >
                    <span>{title}</span>
                    <span className="transform transition-transform duration-300 ease-in-out group-hover:translate-x-1 group-hover:text-high-contrast-text">
                        <ChevronRight className="fill-none w-5 h-5" />
                    </span>
                </Link>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted/40">
                <Image
                    src={image}
                    alt={title}
                    fill
                    priority
                    placeholder={isStatic ? "blur" : "empty"}
                    sizes="(max-width: 768px) 100vw, 720px"
                    className="object-cover"
                />
            </div>
        </div>
    );
}
