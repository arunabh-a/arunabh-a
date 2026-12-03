import React from "react";
import Image, { type StaticImageData } from "next/image";
import { Timeline } from "@/components/custom/Timeline";
import Link from "next/link";
import type { Metadata } from "next";
import { PROFILE } from "@/lib/constants";

import wowPunjabImg from "../../../public/experience/wow_punjab.jpg";
import wowStageImg from "../../../public/experience/wow_stage.jpg";
import tabenspaceImg from "../../../public/experience/Tabenspace.png";
import sadamImg from "../../../public/experience/sadam.png";
import rjPoliceImg from "../../../public/experience/RJ-Police.jpg";
import funImg from "../../../public/experience/fun.jpg";
import unbiaslyImg from "../../../public/experience/unbiasly.jpg";
import hoocupImg from "../../../public/experience/hoocup.jpg";

export const metadata: Metadata = {
    title: "Journey — Arunabh Bhattacharya",
    description:
        "Developer journey of Arunabh Bhattacharya from 2021 to present — hackathons, full-stack projects, founding startup engineering, and building Tabenspace.",
    alternates: {
        canonical: `${PROFILE.url}/journey`,
    },
    openGraph: {
        title: `Journey | ${PROFILE.name} — Full Stack Developer`,
        description:
            "Software engineering journey, hackathons, and projects by Arunabh Bhattacharya.",
        url: `${PROFILE.url}/journey`,
    },
};

function JourneyImage({
    src,
    alt,
    priority = false,
}: {
    src: StaticImageData;
    alt: string;
    priority?: boolean;
}) {
    return (
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted/40">
            <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                placeholder="blur"
                sizes="(max-width: 768px) 45vw, 340px"
                className="object-cover exp-img"
            />
        </div>
    );
}

const data = [
    {
        title: "2021-22",
        content: (
            <div>
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-4xl font-normal mb-8">
                    Started my journey as a Web Developer.
                </p>
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-xl font-normal mb-8">
                    Joined Google Developer Student Club - LPU as a Web Team
                    Member
                </p>
                <div className="grid grid-cols-2 gap-4 w-full">
                    <JourneyImage
                        src={wowPunjabImg}
                        alt="Google Developer Student Club — WOW Punjab event"
                        priority
                    />
                    <JourneyImage
                        src={wowStageImg}
                        alt="Arunabh Bhattacharya on stage at WOW Punjab"
                        priority
                    />
                </div>
            </div>
        ),
    },
    {
        title: "2023",
        content: (
            <div>
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-4xl font-normal mb-8">
                    Started Building some Projects
                </p>
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-xl font-normal mb-8">
                    Check Out My Work on my{" "}
                    <Link href="https://github.com/arunabh-a">Github</Link>
                </p>
                <div className="grid grid-cols-2 gap-4 w-full">
                    <JourneyImage
                        src={tabenspaceImg}
                        alt="Tabenspace — browser productivity dashboard project screenshot"
                    />
                    <JourneyImage
                        src={sadamImg}
                        alt="Project screenshot from 2023"
                    />
                </div>
            </div>
        ),
    },
    {
        title: "2024",
        content: (
            <div className="font-euclid">
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-4xl font-normal mb-8">
                    Participated in Hackathons
                </p>
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-xl font-normal mb-8">
                    Had tons of fun and learned a lot.
                </p>
                <div className="mb-8"></div>
                <div className="grid grid-cols-2 gap-4 w-full">
                    <JourneyImage
                        src={rjPoliceImg}
                        alt="Hackathon organised by Rajasthan Police 2024"
                    />
                    <JourneyImage
                        src={funImg}
                        alt="Arunabh having fun at a hackathon in 2024"
                    />
                </div>
            </div>
        ),
    },
    {
        title: "2025",
        content: (
            <div className="font-euclid">
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-4xl font-normal mb-8">
                    Started my Career
                </p>
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-xl font-normal mb-8">
                    Interned at UnbiaslyAI as a Software Developer. Also worked with Hooc AI as a Full Stack Developer (Founding Team).
                </p>
                <div className="mb-8"></div>
                <div className="grid grid-cols-2 gap-4 w-full">
                    <JourneyImage
                        src={unbiaslyImg}
                        alt="Working at UnbiaslyAI as a Software Developer Intern"
                    />
                    <JourneyImage
                        src={hoocupImg}
                        alt="Working at Hooc AI as a Founding Software Developer"
                    />
                </div>
            </div>
        ),
    },
    {
        title: "2026",
        content: (
            <div className="font-euclid">
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-4xl font-normal mb-8">
                    Writing...
                </p>
                <div className="mb-8"></div>
                <div className="grid grid-cols-2 gap-4 w-full"></div>
            </div>
        ),
    },
];

const Page = () => {
    return (
        <div className="flex items-center justify-center">
            <div className="w-full md:max-w-5xl">
                <div className=" w-full flex-col gap-2 flex px-4">
                    <h1 className="text-3xl font-mono font-semibold">Developer Journey &bull; Arunabh Bhattacharya</h1>
                    <p className="text-sm text-muted-foreground">Software engineering milestones, hackathons, startup roles, and building Tabenspace.</p>
                </div>
                <Timeline data={data} />
            </div>
        </div>
    );
};

export default Page;
