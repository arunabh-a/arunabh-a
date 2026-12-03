import { PROFILE } from "@/lib/constants";
import Image from "next/image";
import avatarImg from "../../public/me-pic.webp";

const AboutSection = () => {
    return (
        <section
            id="about"
            aria-labelledby="about-heading"
            className="flex flex-col-reverse md:flex-row items-center justify-between gap-8"
        >
            <div className="flex flex-col justify-center items-center md:justify-start md:items-start space-y-3">
                <h2
                    id="about-heading"
                    className="text-sm font-semibold text-foreground font-mono mb-3"
                >
                    About
                </h2>
                <div className="text-muted-foreground leading-relaxed text-xs md:text-sm space-y-3">
                    {PROFILE.about.map((sentence, index) => (
                        <p
                            key={index}
                            dangerouslySetInnerHTML={{ __html: sentence }}
                        />
                    ))}
                </div>
            </div>
            <div className="relative shrink-0 w-28 md:w-36 lg:w-48 aspect-square rounded-full overflow-hidden border-2 border-border bg-muted/40">
                <Image
                    src={avatarImg}
                    alt={`${PROFILE.name} — Full Stack Developer & Software Engineer`}
                    fill
                    priority
                    placeholder="blur"
                    sizes="(max-width: 768px) 112px, (max-width: 1024px) 144px, 192px"
                    className="object-cover"
                />
            </div>
        </section>
    );
};

export default AboutSection;
