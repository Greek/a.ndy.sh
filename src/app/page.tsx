import Image from "next/image";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { GlobeIcon, MailIcon, Music4Icon, PhoneIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RESUME_DATA } from "@/data/resume-data";
import { ProjectCard } from "@/components/ProjectCard";
import Blogs from "@/components/Blogs";
import { getLastFmRecentTracks } from "@/lib";

export const metadata: Metadata = {
  description: RESUME_DATA.summary,
};

export const dynamic = "force-dynamic";

export default async function Page() {
  const { track: recentTracks } = await getLastFmRecentTracks(
    "isthisandywandy"
  );
  const latestTrack = recentTracks[0];
  const latestTrackDisplay = `${latestTrack.artist["#text"]} &mdash; ${latestTrack.name}`;

  return (
    <main className="relative scroll-my-12 overflow-auto print:p-12">
      <section className="space-y-8 print:space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex-1 space-y-1">
            <h1 className="text-3xl font-bold m-0">{RESUME_DATA.name}</h1>
            <p className="max-w-md text-base text-pretty print:text-sm text-neutral-500 dark:text-neutral-400 p-0 mr-2">
              {RESUME_DATA.about}
            </p>
            <div className="flex-1 ">
              <p className="max-w-md items-center text-pretty font-mono text-xs text-neutral-500 dark:text-neutral-400">
                <a
                  className="inline-flex gap-x-1.5 align-baseline leading-none hover:underline decoration-transparent hover:decoration-neutral-400 font-normal"
                  href={RESUME_DATA.location.link}
                  target="_blank"
                >
                  <GlobeIcon className="h-3 w-3" />
                  {RESUME_DATA.location.label}
                </a>
              </p>
              {latestTrack["@attr"]?.nowplaying == "true"  && (

                <p className="max-w-md items-center text-pretty font-mono text-xs text-neutral-500 dark:text-neutral-400">
                <a
                  className="inline-flex gap-x-1.5 align-baseline leading-none hover:underline decoration-transparent hover:decoration-neutral-400 font-normal"
                  href={latestTrack.url}
                  target="_blank"
                  >
                  <Music4Icon className="h-3 w-3" />{" "}
                  <span
                    dangerouslySetInnerHTML={{ __html: latestTrackDisplay }}
                    ></span>
                </a>
              </p>
              )}
              <div className="flex gap-x-1 pt-1 font-mono text-sm text-neutral-500 dark:text-neutral-400 print:hidden">
                {RESUME_DATA.contact.email ? (
                  <Button
                    className="h-8 w-8"
                    variant="outline"
                    size="icon"
                    asChild
                  >
                    <a href={`mailto:${RESUME_DATA.contact.email}`}>
                      <MailIcon className="h-4 w-4" />
                    </a>
                  </Button>
                ) : null}
                {RESUME_DATA.contact.tel ? (
                  <Button
                    className="h-8 w-8"
                    variant="outline"
                    size="icon"
                    asChild
                  >
                    <a href={`tel:${RESUME_DATA.contact.tel}`}>
                      <PhoneIcon className="h-4 w-4" />
                    </a>
                  </Button>
                ) : null}
                {RESUME_DATA.contact.socials.map((social) => (
                  <Button
                    key={social.name}
                    className="h-8 w-8"
                    variant="outline"
                    size="icon"
                    asChild
                  >
                    <a href={social.url}>
                      <social.icon className="h-4 w-4" />
                    </a>
                  </Button>
                ))}
              </div>
              <div className="hidden flex-col gap-x-1 font-mono text-sm text-muted-foreground print:flex">
                {RESUME_DATA.contact.email ? (
                  <a
                    className="inline-flex items-center gap-x-2"
                    href={`mailto:${RESUME_DATA.contact.email}`}
                  >
                    <MailIcon className="h-3 w-3" />

                    <span className="underline">
                      {RESUME_DATA.contact.email}
                    </span>
                  </a>
                ) : null}
                {RESUME_DATA.contact.tel ? (
                  <a
                    className="inline-flex items-center gap-x-2"
                    href={`tel:${RESUME_DATA.contact.tel}`}
                  >
                    <PhoneIcon className="h-3 w-3" />

                    <span className="underline">{RESUME_DATA.contact.tel}</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
          <div className="relative h-28 w-28">
            <Image
              className="rounded-full object-cover"
              alt={RESUME_DATA.name}
              src={RESUME_DATA.avatarUrl}
              fill
              sizes="112px"
            />
            <div
              className="avatar-fallback absolute inset-0 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-2xl font-semibold text-neutral-600 dark:text-neutral-300"
              style={{ display: "none" }}
            >
              {RESUME_DATA.initials}
            </div>
          </div>
        </div>
        <Section className="font-normal">
          <h2 className="text-xl font-bold">About</h2>
          <p className="text-pretty p-0">{RESUME_DATA.summary}</p>
        </Section>
        <Section className="flex print:hidden gap-y-0">
          <div className="gap-y-2 flex flex-col">
            <h2 className="text-xl font-bold">Blogs</h2>
            <p className="font-normal">
              I don&apos;t do much writing, but when I do, I try my best to make
              it the best read possible. Most of my writings will be about tech
              and trends but I write about anything. <br />
            </p>
          </div>
          <br />
          <hr />
          <Blogs limit={2} />
        </Section>
        <Section>
          <h2 className="text-xl font-bold">Work Experience</h2>
          <div className="flex-1 space-y-6">
            {RESUME_DATA.work.map((work) => {
              return (
                <Card key={work.company} className="border-0 !bg-transparent">
                  <CardHeader className="p-0">
                    <div className="flex items-center justify-between gap-x-2 text-base">
                      <h3 className="inline-flex items-center justify-center gap-x-1 font-semibold leading-none">
                        <a
                          className="hover:underline decoration-transparent hover:decoration-neutral-400"
                          href={work.link}
                        >
                          {work.company}
                        </a>

                        <span className="inline-flex gap-x-1">
                          {work.badges?.map((badge) => (
                            <Badge
                              variant="secondary"
                              className="align-middle text-xs"
                              key={badge}
                            >
                              {badge}
                            </Badge>
                          ))}
                        </span>
                      </h3>
                      <div className="text-sm font-normal tabular-nums text-neutral-500 dark:text-neutral-400">
                        {work.start} - {work.end}
                      </div>
                    </div>

                    <h4 className="dark:text-neutral-300 text-sm leading-none font-normal">
                      {work.title}
                    </h4>
                  </CardHeader>
                  <CardContent className="mt-2 text-sm">
                    {work.description.length > 1 && (
                      <ul className="list-disc ml-6 gap-y-2">
                        {work.description.map((work) => {
                          return (
                            <li
                              key={work.text}
                              className={
                                "text-neutral-700 dark:text-neutral-200/80 font-normal"
                              }
                              dangerouslySetInnerHTML={{ __html: work.text }}
                            />
                          );
                        })}
                      </ul>
                    )}
                    {work.description.length == 1 && (
                      <span
                        className="text-neutral-700 dark:text-neutral-200/80 font-normal"
                        dangerouslySetInnerHTML={{
                          __html: work.description[0].text,
                        }}
                      ></span>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Section>
        {RESUME_DATA.education.length > 0 && (
          <Section>
            <h2 className="text-2xl font-bold">Education</h2>
            <div className="flex-1 space-y-4">
              {RESUME_DATA.education.map((education: any) => {
                return (
                  <Card key={education.school}>
                    <CardHeader>
                      <div className="flex items-center justify-between gap-x-2 text-base">
                        <h3 className="font-semibold leading-none">
                          {education.school}
                        </h3>
                        <div className="text-sm tabular-nums text-neutral-500">
                          {education.start} - {education.end}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="mt-2">
                      {education.degree}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </Section>
        )}
        <Section>
          <h2 className="text-xl font-bold">Skills</h2>
          <div className="flex flex-wrap gap-1">
            {RESUME_DATA.skills.map((skill) => {
              return (
                <Badge key={skill} variant={"secondary"}>
                  {skill}
                </Badge>
              );
            })}
          </div>
        </Section>
        <Section className="print-force-new-page scroll-mb-16 pb-12 print:hidden">
          <h2 className="text-xl font-bold">Projects</h2>
          <div className="grid grid-cols-1 gap-3 print:grid-cols-3 print:gap-2 md:grid-cols-2 lg:grid-cols-3">
            {RESUME_DATA.projects.map((project) => {
              return (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  tags={project.techStack}
                  link={"link" in project ? project.link.href : undefined}
                />
              );
            })}
          </div>
        </Section>
      </section>
    </main>
  );
}
