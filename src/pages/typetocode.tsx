import CaseStudy from "@/components/case-study"
import { usePageMeta } from "@/lib/use-page-meta"

const Typetocode = () => {
  usePageMeta(
    "typetocode case study",
    "typetocode is a keyboard and typing tester with a twist of learning code, built with React, TypeScript, Tailwind CSS and CodeMirror."
  )

  return (
    <CaseStudy
      title="typetocode"
      banner={{
        src: "/work/typetocode-banner.svg",
        alt: "typetocode: typing practice, with code",
      }}
      intro={
        <>
          A keyboard and typing tester with a twist of learning code. Instead
          of practising on prose, you type real code, so the practice builds
          speed and familiarity with the syntax at the same time.
        </>
      }
      stack={[
        ["Framework", "React and TypeScript"],
        ["UI", "Tailwind CSS"],
        ["Editor", "CodeMirror"],
      ]}
      chips={["React", "TypeScript", "Tailwind CSS", "CodeMirror"]}
    />
  )
}

export default Typetocode
