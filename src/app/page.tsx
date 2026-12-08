import { LEVELS, subjectsData } from "@/app/data/subjects";

const BASE_URL = "https://nigeria-subjects-api.vercel.app";

const endpoints = [
  {
    method: "GET",
    path: "/api/subjects",
    description: "List every level with its subject count and URL.",
  },
  {
    method: "GET",
    path: "/api/subjects/{level}",
    description: "List the subjects for one level, for example primary_1 or sss_1.",
  },
  {
    method: "GET",
    path: "/api/subjects/{level}?contains=math",
    description: "Filter the subjects for one level by a case-insensitive search term.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <header className="border-b border-neutral-200 pb-8">
          <p className="text-sm font-semibold text-green-700">
            Free public API
          </p>
          <h1 className="mt-2 text-4xl font-bold">Nigeria Subjects API</h1>
          <p className="mt-4 text-lg text-neutral-600">
            Nigerian school subjects by level, from the pre-2025 NERDC
            curriculum. No key needed. Use it from any app or website.
          </p>
          <p className="mt-4 rounded-md bg-neutral-100 px-4 py-3 font-mono text-sm">
            {BASE_URL}
          </p>
        </header>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Endpoints</h2>
          <div className="mt-4 space-y-4">
            {endpoints.map((endpoint) => (
              <div
                key={endpoint.path}
                className="rounded-md border border-neutral-200 p-4"
              >
                <p className="font-mono text-sm">
                  <span className="font-bold text-green-700">
                    {endpoint.method}
                  </span>{" "}
                  {endpoint.path}
                </p>
                <p className="mt-1 text-neutral-600">{endpoint.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-neutral-600">
            Try it in your browser:{" "}
            <a
              className="font-mono text-sm text-green-700 underline"
              href={`${BASE_URL}/api/subjects/sss_1?contains=math`}
            >
              {BASE_URL}/api/subjects/sss_1?contains=math
            </a>
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Example response</h2>
          <pre className="mt-4 overflow-x-auto rounded-md bg-neutral-900 p-4 text-sm text-neutral-100">{`GET /api/subjects/sss_1?contains=math

{
  "level": "sss_1",
  "count": 2,
  "total": 74,
  "subjects": [
    "Further Mathematics",
    "General Mathematics"
  ],
  "curriculum": "Pre-2025 NERDC curriculum",
  "source": "https://www.nerdc.gov.ng/..."
}`}</pre>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Levels</h2>
          <p className="mt-2 text-neutral-600">
            Each list is the full catalogue of subjects available at that
            level. It is not a per-year offering, so no student takes every
            subject in a list.
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {LEVELS.map((level) => (
              <li
                key={level}
                className="rounded-md border border-neutral-200 px-3 py-2 font-mono text-sm"
              >
                {level}{" "}
                <span className="text-neutral-500">
                  ({subjectsData[level].length})
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Open source</h2>
          <p className="mt-2 text-neutral-600">
            The code is MIT licensed. The data is the pre-2025 NERDC
            curriculum, with its source linked in the README. Found a wrong
            subject name? Open an issue or a pull request on GitHub.
          </p>
          <p className="mt-4 space-x-4">
            <a
              className="text-green-700 underline"
              href="https://github.com/mayormankind/nigeria-subjects-api"
            >
              GitHub repo
            </a>
            <a
              className="text-green-700 underline"
              href={`${BASE_URL}/openapi.json`}
            >
              OpenAPI spec
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
