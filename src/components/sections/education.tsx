import { EDUCATION } from "@/data/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const EducationSection = () => {
  return (
    <SectionWrapper
      id="education"
      className="flex min-h-[80vh] flex-col items-center justify-center py-20"
    >
      <div className="mx-auto w-full max-w-4xl px-4 md:px-8">
        <SectionHeader
          id="education"
          title="Formation"
          desc="Mon parcours académique."
          className="mb-12 mt-0 md:mb-16"
        />
        <div className="grid gap-6 md:grid-cols-2">
          {EDUCATION.map((education) => (
            <Card
              key={education.id}
              className="border-border bg-card text-card-foreground shadow-sm"
            >
              <CardHeader>
                <CardTitle className="text-xl font-semibold tracking-tight">
                  {education.degree}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base font-semibold text-muted-foreground">
                  {education.institution}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default EducationSection;
