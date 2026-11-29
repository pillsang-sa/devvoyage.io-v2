import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { CaseDiagram } from "@/components/portfolio/case-diagram";
import {
  SystemDiagram,
  type DiagramTier,
} from "@/components/portfolio/system-diagram";
import { portfolioSchema } from "@/lib/schema";
import {
  OG_IMAGE,
  SITE_LOCALE,
  SITE_NAME,
  SKILLS,
  absoluteUrl,
  alternatesFor,
} from "@/lib/site";

const PORTFOLIO_DESCRIPTION = "그동안 만들어온 작업들입니다.";

export const metadata: Metadata = {
  title: "포트폴리오",
  description: PORTFOLIO_DESCRIPTION,
  alternates: alternatesFor("/portfolio"),
  openGraph: {
    type: "profile",
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    url: absoluteUrl("/portfolio"),
    title: `포트폴리오 · ${SITE_NAME}`,
    description: PORTFOLIO_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

/* One problem worked through end to end. Every case keeps the same order —
   title, figure, problem, solution, result — so that from the second case on
   the reader already knows where each part sits. The resume lists the rest
   of the work; this page only carries what needs the detail. */
type CaseStudy = {
  title: string;
  /* Names the exported drawing: public/images/portfolio/<slug>.svg. */
  slug: string;
  project: string;
  url?: string;
  figure: DiagramTier[];
  problem: string;
  solution: string[];
  results: string[];
  /* What is still unsolved. Left out where there is nothing verified to say. */
  openIssue?: string;
};

const cases: CaseStudy[] = [
  {
    title: "앱이 계속 늘어나는 저장소에서, 함께 쓸 것과 나눌 것을 정한 경험",
    slug: "case-1-catalog",
    project: "리워드롭",
    figure: [
      {
        label: "`pnpm-workspace.yaml` · catalog",
        nodes: [
          { name: "next: 16.2.4", code: true, focus: true },
          { name: "@sentry/nextjs: ^10.71.0", code: true },
          { name: "@types/node: ^22", code: true },
          { name: "그 밖의 공용 의존성", detail: "버전은 이 목록에만 적음" },
        ],
        link: "각 앱 `package.json`은 `\"next\": \"catalog:\"`처럼 목록을 가리키기만 함",
      },
      {
        label: "`apps/*`",
        nodes: [
          { name: "offers", code: true },
          { name: "help", code: true },
          { name: "event", code: true },
          { name: "multi-mission", code: true },
          { name: "media", code: true },
        ],
        link: "`pnpm-lock.yaml`의 catalogs 슬롯 하나로 해석",
      },
      {
        label: "설치 결과",
        nodes: [
          {
            name: "라이브러리마다 버전 하나",
            detail: "같은 표기가 앱마다 다른 버전으로 깔리던 경로가 사라짐",
            focus: true,
          },
          { name: "@types/node", code: true, detail: "4벌 → 1벌" },
          { name: "tailwindcss", code: true, detail: "3벌 → 2벌" },
        ],
      },
      {
        label: "목록에 넣지 않은 것",
        aside: true,
        nodes: [
          {
            name: "packages/* peerDependencies",
            code: true,
            detail: "라이브러리가 받는 범위(`react ^19.0.0`)는 넓게 유지",
          },
          {
            name: "한 앱만 쓰는 의존성",
            detail: "그 앱의 `package.json`에 직접 적음",
          },
        ],
      },
    ],
    problem:
      "앱이 하나둘 늘어나면서, 같은 라이브러리가 앱마다 다른 버전으로 돌기 시작했습니다. 한 저장소에서 여러 앱을 함께 관리했지만, 버전은 앱마다 따로 정했습니다. 앱마다 업그레이드 시점이 달라 프레임워크의 메이저 버전까지 갈렸습니다. 버전을 똑같이 적은 라이브러리조차 앱마다 다른 버전으로 깔려 있었습니다. 한 앱에서 확인한 동작이 다른 앱에서도 같다고 말할 수 없었습니다.",
    solution: [
      "업그레이드가 밀리는 것은 결과였고, 원인은 버전을 앱마다 따로 정하는 구조였습니다. 여러 앱이 함께 쓰는 라이브러리는 버전을 한 곳의 목록에만 적었습니다. 앱은 그 목록을 가리키기만 합니다. 목록에 적힌 라이브러리는 모든 앱에서 같은 버전 하나로 설치됩니다.",
      "한 번에 바꾸지 않고 위험이 낮은 순서로 나눠 옮겼습니다. 먼저 표기가 이미 같은 라이브러리를 옮겼습니다. 다음으로 메이저 버전이 같은 것을 맞췄습니다. 메이저 버전이 갈린 프레임워크는 뒤처진 앱을 먼저 올린 뒤에 목록에 넣었습니다. 단계마다 모든 앱을 빌드하고 기존 테스트를 전부 돌렸습니다.",
      "넣지 않을 것도 정했습니다. 공용 라이브러리가 받는 React 버전은 일부러 넓게 열어 두었습니다. 앱과 같은 값으로 묶으면 라이브러리가 쓸 수 있는 범위가 좁아지기 때문입니다. 새 앱을 들여올 때도 같은 기준을 썼습니다. 다른 앱도 쓰는 라이브러리만 목록에 넣고, 그 앱만 쓰는 것은 그 앱 안에 두었습니다.",
    ],
    results: [
      "모든 앱의 프레임워크 · 에러 수집 도구 버전을 하나로 통일",
      "한 라이브러리가 여러 버전으로 깔리던 문제 감소: Tailwind 3벌 → 2벌, Node 타입 4벌 → 1벌",
      "새 컴파일러를 앱 전체에 도입할 때도 버전은 목록 한 줄만 추가",
    ],
    openIssue:
      "목록을 쓰라고 강제하는 장치는 아직 없습니다. 새 라이브러리를 앱에 직접 적어도 검사에서 걸리지 않습니다.",
  },
  {
    title: "어떤 버전의 앱에서 열려도 동작하도록, 앱과 웹의 연결 구조를 설계한 경험",
    slug: "case-2-bridge",
    project: "리워드롭",
    figure: [
      {
        label: "매체사 앱 (Android · iOS SDK)",
        nodes: [
          { name: "Android v0", code: true },
          { name: "Android v1", code: true },
          { name: "iOS v0", code: true },
          {
            name: "웹보다 먼저 나온 버전",
            detail: "예: iOS v1. 웹에는 아직 구현이 없음",
          },
        ],
        link: "WebView가 `env` · `version`을 웹에 전달",
      },
      {
        label: "웹 (Next.js) · 브리지 선택",
        nodes: [
          {
            name: "getBridge(env, version)",
            code: true,
            focus: true,
            detail: "없는 버전이면 같은 플랫폼 하위 버전으로. 폴백은 Sentry에 한 번 기록",
          },
          {
            name: "bridges satisfies Record<string, Bridge>",
            code: true,
            detail: "`close` · `join` · `installCheck` 모두 필수. 빠지면 빌드 실패",
          },
        ],
        link: "`installCheck(packageName)` → `boolean | null`. 응답은 순번 registry id로 짝지음",
      },
      {
        label: "호출부 판정",
        nodes: [
          { name: "true", code: true, detail: "광고 참여 진행" },
          { name: "false", code: true, detail: "앱 설치 안내" },
          {
            name: "null",
            code: true,
            focus: true,
            detail: "판정 불가. 재시도 안내, Sentry에 `BridgeError`로 기록",
          },
        ],
      },
    ],
    problem:
      "웹이 모르는 버전의 앱에서 열리면, 핵심 기능이 에러 없이 멈췄습니다. 리워드롭은 매체사 앱 안에 띄운 웹 화면에서 동작합니다. 웹은 배포하는 순간 모두에게 바뀌지만, 앱은 사용자가 업데이트해야 바뀝니다. 그래서 같은 웹 화면이 여러 버전의 앱 안에서 동시에 열립니다. 모르는 버전에서는 닫기 버튼을 눌러도 반응이 없었습니다. 광고 참여는 앱이 아닌 웹 화면 안에서 링크만 열었습니다. 웹은 '앱에 그 기능이 없는 경우'와 '광고 앱을 설치하지 않은 경우'도 구분하지 못했습니다. 이 모든 일이 조용히 일어나서 아무도 알아챌 수 없었습니다.",
    solution: [
      "모르는 버전이 와도, 같은 플랫폼의 가장 가까운 아래 버전으로 동작하게 했습니다. 아는 버전이면 그대로 쓰고, 아래 버전도 없을 때만 일반 웹 방식으로 처리합니다. 웹보다 먼저 나온 새 버전의 앱도 같은 규칙을 따릅니다. 버전이 내려간 일은 기록으로 남겨, 실제로 어떤 버전이 들어오는지 볼 수 있게 했습니다.",
      "모든 버전이 지켜야 할 약속을 하나로 정하고, 빠뜨리면 배포 전에 걸리게 했습니다. 버전에 따라 있어도 되고 없어도 되던 기능을 모두 필수로 바꿨습니다. 돌려주는 값의 모양도 하나로 맞췄습니다. 새 버전을 추가하다 기능 하나를 빠뜨리면 빌드 단계에서 바로 알 수 있습니다.",
      "확인할 수 없는 상황은 '설치 안 됨'과 따로 다루게 했습니다. 아래 버전으로 내려가면, 그 앱에 필요한 기능이 정말 있는지 알 수 없습니다. 그래서 기능을 쓰기 전에 먼저 있는지 확인합니다. 없거나 응답이 오지 않으면 '확인할 수 없음'으로 표시하고 다시 시도하도록 안내합니다. 앱을 설치한 사용자가 어뷰징 의심 문구를 보던 문제도 함께 막았습니다.",
    ],
    results: [
      "모르는 버전의 앱에서도 닫기와 참여가 동작",
      "플랫폼 · 버전별 구현이 모두 같은 약속을 지키는지 빌드에서 검사",
      "'확인할 수 없음'을 '설치 안 됨'과 분리",
    ],
    openIssue:
      "버전 규칙을 지켜줄 자동 테스트가 아직 없습니다. 실제로 어떤 버전의 앱이 들어오는지도 기록이 쌓이는 대로 확인하려 합니다.",
  },
  {
    title: "느린 응답 하나 때문에 화면 전체가 비지 않도록, 준비된 부분부터 보여준 경험",
    slug: "case-3-streaming",
    project: "리워드롭",
    url: "https://ivekorea.notion.site/13471551813f80448fcbf68005063d4a?pvs=74",
    figure: [
      {
        label: "브라우저 (매체사 앱 속 WebView)",
        nodes: [
          { name: "HTML 스트림 수신", detail: "셸이 먼저 오고, 경계마다 채워짐" },
          {
            name: "React Query 캐시",
            detail: "`staleTime` 3~5분 동안 다시 요청하지 않음. 홈을 떠날 때 무효화",
          },
        ],
        link: "셸 HTML을 먼저 받고, 경계가 준비될 때마다 이어서 스트리밍으로 받음",
      },
      {
        label: "Next.js 서버 (App Router)",
        nodes: [
          { name: "셸", detail: "네트워크를 타지 않는 await만 남김" },
          {
            name: "`<Suspense>` 경계 × 섹션",
            focus: true,
            detail: "경계마다 자기 prefetch만 기다림",
          },
          {
            name: "HydrationBoundary",
            code: true,
            detail: "서버에서 받은 값을 클라이언트 캐시로 넘김",
          },
        ],
        link: "서버 간 요청. 토큰과 사용자 IP(`x-forwarded-for`)를 함께 전달",
      },
      {
        label: "API (FastAPI · AWS Lambda)",
        nodes: [
          { name: "광고 목록", detail: "가장 느린 응답. 따로 스트리밍" },
          { name: "포인트 · 부스팅 · 배너 등" },
        ],
        link: "SQLAlchemy (async)",
      },
      {
        label: "MySQL",
        nodes: [{ name: "광고 · 매체 · 유저 데이터" }],
      },
    ],
    problem:
      "가장 느린 응답 하나가 화면 전체를 붙잡고 있었습니다. 오퍼월 화면은 여러 곳에서 데이터를 받아 그립니다. 그런데 모든 데이터를 다 받은 뒤에야 화면을 그리는 구조였습니다. 광고 목록처럼 느린 응답이 있는 화면은 처음부터 끝까지 비어 있었습니다. 영역마다 준비해 둔 로딩 표시도 한 번도 보이지 않았습니다.",
    solution: [
      "화면을 영역으로 나눠, 준비된 영역부터 채워지게 했습니다. 화면 뼈대를 먼저 보내고, 각 영역은 자기 데이터만 기다립니다. 페이지 전체에 로딩 화면 하나를 씌우는 방법은 결국 모두가 함께 기다리게 해서 쓰지 않았습니다. 공통 데이터를 모든 페이지가 공유하는 틀에서 받는 방법도 버렸습니다. 그러면 모든 페이지가 그만큼 늦게 시작합니다.",
      "홈에서 같은 데이터를 두 번 받던 요청을 없앴습니다. 일부 데이터는 서버에서 받아 보여준 직후, 브라우저에서 같은 요청을 또 보냈습니다. 모두 캐시 설정 문제였지만 원인은 조금씩 달랐습니다. '홈에 다시 들어오면 새로 받는다'는 원래 동작은 홈을 떠날 때 캐시를 비우는 방식으로 지켰습니다.",
    ],
    results: [
      "홈 · 광고 목록 · 스토어 화면에 적용",
      "홈에 들어올 때 중복 요청 3개 → 0개",
    ],
    openIssue:
      "이 구조는 로컬에서 검증할 수 없습니다. 로그인 정보를 넣어주는 앱이 로컬에는 없기 때문입니다. 화면이 실제로 나뉘어 도착하는지는 배포 후 실기기에서 확인합니다.",
  },
  {
    title:
      "견적서 PDF를 만드는 동안 화면이 멈추지 않게 하고, 쓴 메모리까지 돌려받은 경험",
    slug: "case-4-pdf-worker",
    project: "찾아옥외",
    url: "https://findooh.co.kr",
    figure: [
      {
        label: "메인 스레드 (React UI)",
        nodes: [
          {
            name: "new Worker(new URL(...))",
            code: true,
            detail: "다운로드할 때마다 생성. URL은 인라인으로 둬야 번들러가 인식",
          },
          {
            name: "견적 데이터 쿼리",
            detail: "`gcTime: 0`. 다운로드가 끝나면 캐시에서 바로 삭제",
          },
        ],
        link: "comlink `wrap` · `expose`. `postMessage`를 함수 호출처럼 감쌈",
      },
      {
        label: "Worker 스레드",
        nodes: [
          {
            name: "@react-pdf/renderer",
            code: true,
            focus: true,
            detail: "견적서 Document · Page 렌더. 화면은 계속 동작",
          },
          {
            name: "네이버 Static Map 이미지",
            detail: "매체마다 위치 지도. 매체가 많을수록 페이지가 늘어남",
          },
        ],
        link: "완성된 PDF를 `Blob`으로 반환",
      },
      {
        label: "메인 스레드 (다운로드 후)",
        nodes: [
          { name: "Blob 파일 저장" },
          { name: "proxy[releaseProxy]()", code: true, detail: "프록시 참조 해제" },
          {
            name: "worker.terminate()",
            code: true,
            focus: true,
            detail: "Worker가 쓴 메모리를 통째로 회수",
          },
        ],
      },
    ],
    problem:
      "매체를 많이 고를수록, PDF를 만드는 동안 화면이 멈출 위험이 커졌습니다. 찾아옥외에서는 고른 매체로 견적서를 PDF로 내려받을 수 있습니다. 매체마다 지도 이미지가 들어가서, 매체가 많을수록 PDF도 길어졌습니다. 그런데 PDF는 화면을 그리는 곳과 같은 곳에서 만들어지고 있었습니다. 사용하던 도구의 공식 문서도 30장이 넘으면 화면이 멈출 수 있다고 안내했습니다.",
    solution: [
      "PDF를 만드는 일을 화면과 분리된 백그라운드 작업으로 옮겼습니다. 그동안에도 화면은 멈추지 않습니다. 백그라운드와 주고받는 코드는 함수 하나를 부르듯 쓸 수 있게 감쌌습니다.",
      "다 만든 뒤에는 작업을 통째로 종료해, 쓴 메모리를 돌려받았습니다. 백그라운드 작업은 다운로드할 때마다 새로 시작하고, 파일을 받으면 바로 끝냅니다. PDF용 데이터도 다운로드가 끝나면 남기지 않고 지웁니다.",
      "도중에 브라우저가 작업 파일을 동영상 파일로 착각하는 문제도 풀었습니다. 파일 경로를 변수로 빼 두면 빌드 도구가 그 파일을 알아보지 못한 것이 원인이었습니다. 경로를 그 자리에 바로 적자 정상적으로 동작했습니다.",
    ],
    results: [
      "PDF 생성을 화면과 완전히 분리",
      "정리 코드를 넣고 뺀 메모리 기록을 비교해 해제 확인",
    ],
    openIssue:
      "PDF에 줄 간격을 지정하면 만드는 도중 브라우저가 멈추는 문제가 남아 있습니다. 사용하던 도구의 저장소에 이슈를 올려 두었습니다.",
  },
];

/* The drawing's text alternative: where the request goes, tier by tier. */
function diagramAlt(study: CaseStudy) {
  const path = study.figure
    .filter((tier) => !tier.aside)
    .map((tier) => tier.label.replaceAll("`", ""))
    .join(" → ");
  return `${study.title} 구성도: ${path}`;
}

function ExternalLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 rounded-sm text-sm text-muted underline decoration-border underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {new URL(href).host}
      <span aria-hidden="true">↗</span>
      <span className="sr-only">(새 탭)</span>
    </a>
  );
}

function PartLabel({ children }: { children: string }) {
  return (
    <h3 className="text-sm font-semibold text-foreground">
      {children}
    </h3>
  );
}

export default function PortfolioPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={portfolioSchema()} />

      <header data-reveal="">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          포트폴리오
        </h1>
        <p className="mt-4 text-base leading-relaxed sm:text-lg">
          화면에서 출발해 API와 DB, 배포까지 서비스가 돌아가는 전 과정을 직접
          다루는 개발자입니다. 일할 때 늘 고민하는 질문은 두 가지입니다. 사용자의
          정보가 새어 나가지 않는가, 그리고 어딘가 하나가 고장 나도 서비스는 계속
          돌아가는가. 문제가 생길 때마다 급하게 고치기보다, 처음부터 구조로 답하려고
          합니다.
        </p>
        <p className="mt-6 text-sm leading-relaxed text-muted">
          <span className="me-2 font-medium text-foreground">주로 쓰는 기술</span>
          {SKILLS.join(" · ")}
        </p>
      </header>

      <ol className="mt-16 space-y-20">
        {cases.map((study, index) => (
          <li key={study.title}>
            <article aria-labelledby={`case-${index + 1}`}>
              <div data-reveal="">
                <p className="text-sm text-muted">
                  사례 {index + 1} · {study.project}
                </p>
                <h2
                  id={`case-${index + 1}`}
                  className="mt-1 scroll-mt-28 text-lg font-bold leading-snug tracking-tight sm:text-xl"
                >
                  {study.title}
                </h2>
              </div>

              <div
                data-reveal=""
                className="mt-2 border-b-2 border-border-strong pb-3"
              >
                {study.url ? (
                  <p>
                    <ExternalLink href={study.url} />
                  </p>
                ) : null}
              </div>

              <div data-reveal="" className="mt-6">
                <CaseDiagram
                  slug={study.slug}
                  alt={diagramAlt(study)}
                  fallback={
                    <SystemDiagram
                      title={`${study.title} 구성도`}
                      tiers={study.figure}
                    />
                  }
                />
              </div>

              <div
                data-reveal=""
                className="mt-8 space-y-6 text-base leading-relaxed text-muted"
              >
                <section>
                  <PartLabel>문제</PartLabel>
                  <p className="mt-2">{study.problem}</p>
                </section>
                <section>
                  <PartLabel>해결</PartLabel>
                  <div className="mt-2 space-y-3">
                    {study.solution.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
                <section>
                  <PartLabel>결과</PartLabel>
                  <ul className="mt-2 list-disc space-y-1 ps-5 tabular-nums text-foreground marker:text-muted">
                    {study.results.map((result) => (
                      <li key={result}>{result}</li>
                    ))}
                  </ul>
                </section>
                {study.openIssue ? (
                  <section>
                    <PartLabel>아직 풀지 못한 것</PartLabel>
                    <p className="mt-2">{study.openIssue}</p>
                  </section>
                ) : null}
              </div>
            </article>
          </li>
        ))}
      </ol>

      <nav className="mt-16 border-t border-border pt-8">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-lg text-sm font-medium text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          ← 홈으로
        </Link>
      </nav>
    </div>
  );
}
