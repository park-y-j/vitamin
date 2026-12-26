import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/shell";
import { useCatalog, normalizeExtras, useLibrary } from "@/lib/catalog";
import { buildIntake } from "@/lib/intake";
import { guidePath, seedProducts, type Guide, type Ingredient, type Product } from "@/lib/content";
import type { CompareBoard } from "@/lib/compares";
import type { Situation } from "@/lib/situations";
import { noIndexMeta } from "@/lib/meta";
import { SignedIn, SignedOut } from "@/lib/auth/gates";
import { signIn } from "@/lib/auth/client";

export const Route = createFileRoute("/admin")({
  head: () => noIndexMeta("콘텐츠 관리", "/admin"),
  component: AdminPage,
});

type Edit =
  | { type: "guide"; item: Guide }
  | { type: "ingredient"; item: Ingredient }
  | { type: "product"; item: Product }
  | { type: "compare"; item: CompareBoard }
  | { type: "situation"; item: Situation };

function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [pw, setPw] = useState("");
  const [pwError, setPwError] = useState("");
  // Simple password gate that works even when auth is disabled (dev user).
  // Change this value if you want a different password.
  const ADMIN_PASSWORD = "vitamin2026";

  if (!unlocked) {
    return (
      <Shell title="콘텐츠 관리">
        <div className="mt-8 rounded-3xl border border-line bg-surface p-6">
          <h1 className="text-lg font-bold">관리자 확인</h1>
          <p className="mt-2 text-sm text-muted">비밀번호를 입력하세요.</p>
          <form
            className="mt-4 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (pw === ADMIN_PASSWORD) {
                setUnlocked(true);
                setPwError("");
              } else {
                setPwError("비밀번호가 틀렸습니다.");
              }
            }}
          >
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              className="w-full rounded-2xl border border-line bg-bg px-4 py-3 text-sm"
              placeholder="비밀번호"
              autoFocus
            />
            {pwError ? <p className="text-sm text-red-600">{pwError}</p> : null}
            <button type="submit" className="w-full rounded-full bg-green py-3 text-sm font-bold text-white">
              확인
            </button>
          </form>
        </div>
      </Shell>
    );
  }

  const library = useLibrary();
  const extras = normalizeExtras(useCatalog((s) => s.extras));
  const affiliateCode = useCatalog((s) => s.affiliateCode) || "";
  const setAffiliateCode = useCatalog((s) => s.setAffiliateCode);
  const saveGuide = useCatalog((s) => s.saveGuide);
  const saveIngredient = useCatalog((s) => s.saveIngredient);
  const saveProduct = useCatalog((s) => s.saveProduct);
  const saveCompare = useCatalog((s) => s.saveCompare);
  const saveSituation = useCatalog((s) => s.saveSituation);
  const remove = useCatalog((s) => s.remove);
  const navigate = useNavigate();
  const [edit, setEdit] = useState<Edit | null>(null);
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  const overridden = {
    guide: new Set(extras.guides.map((item) => item.slug)),
    ingredient: new Set(extras.ingredients.map((item) => item.slug)),
    product: new Set(extras.products.map((item) => item.slug)),
    compare: new Set(extras.compares.map((item) => item.slug)),
    situation: new Set(extras.situations.map((item) => item.slug)),
  };

  return (
    <Shell title="콘텐츠 관리">
      <SignedOut>
        <div className="mt-8 rounded-3xl border border-line bg-surface p-6 text-center">
          <p className="text-sm text-muted">관리자 화면은 로그인 후 이용할 수 있습니다.</p>
          <div className="mt-4 flex justify-center gap-2">
            <button
              type="button"
              onClick={() => signIn("grok-google")}
              className="rounded-full bg-green px-5 py-2 text-sm font-bold text-white"
            >
              Google로 로그인
            </button>
            <button
              type="button"
              onClick={() => signIn("grok-x")}
              className="rounded-full border border-line px-5 py-2 text-sm font-bold"
            >
              X로 로그인
            </button>
          </div>
        </div>
      </SignedOut>
      <SignedIn>
      <h1 className="mt-4 text-2xl font-extrabold">콘텐츠 관리</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        상품은 서버에 저장되어 모든 방문자에게 보입니다. 가이드·성분 등은 이 브라우저에 저장됩니다.
      </p>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <Count n={library.guides.length} label="가이드" />
        <Count n={library.ingredients.length} label="성분" />
        <Count n={library.products.length} label="제품" />
      </div>
      <Link to="/contents" className="mt-3 block text-sm font-semibold text-green">
        독자에게 보이는 전체 목록
      </Link>
      {edit ? null : (
        <form
          className="mt-4 space-y-3 rounded-3xl border border-line bg-surface p-4"
          onSubmit={(event) => {
            event.preventDefault();
            const draft = buildIntake(query, brand, { description, image });
            if (!draft) {
              setError("주제나 링크를 입력해 주세요.");
              return;
            }
            if (draft.ingredient) saveIngredient(draft.ingredient);
            if (draft.guide) saveGuide(draft.guide);
            saveProduct(draft.product);
            setQuery("");
            setBrand("");
            setDescription("");
            setImage("");
            setError("");
            void navigate({ to: "/products/$slug", params: { slug: draft.product.slug } });
          }}
        >
          <h2 className="font-bold">새로 만들기</h2>
          <p className="text-sm text-muted">주소 다음 줄에 제목을 원문 그대로 적습니다. 영어로 바꾸지 않습니다.</p>
          <input
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
            placeholder="브랜드. 예: Vitamatic. 비우면 제목의 첫 마디"
            className="h-11 w-full rounded-2xl border border-line bg-bg px-3 text-sm"
          />
          <textarea
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            rows={3}
            placeholder={"https://kr.iherb.com/pr/...\nVitamatic (비타매틱), 비타민A(레티닐팔미테이트), 천연 딸기 맛, 25,000IU, 구미젤리 120개"}
            className="w-full rounded-2xl border border-line bg-bg px-3 py-2 text-sm"
          />
          <div className="text-sm">
            <span className="font-semibold">제품 사진</span>
            <span className="mt-1 block text-muted">칸을 누른 뒤 붙여넣기 하세요. 휴대폰은 칸을 길게 눌러 붙여넣기를 고르세요.</span>
            <div className="relative mt-2">
              <div
                contentEditable
                suppressContentEditableWarning
                role="textbox"
                aria-label="제품 사진 붙여넣기"
                tabIndex={0}
                onPaste={(event) => {
                  event.preventDefault();
                  event.currentTarget.replaceChildren();
                  void placeClipboardImage(event.clipboardData, setImage, setError);
                }}
                onInput={(event) => event.currentTarget.replaceChildren()}
                onDrop={(event) => {
                  event.preventDefault();
                  const file = [...event.dataTransfer.files].find((item) => item.type.startsWith("image/"));
                  if (!file) return;
                  void compressImage(file).then(setImage).catch(() => setError("이미지를 읽지 못했습니다."));
                }}
                onDragOver={(event) => event.preventDefault()}
                className="grid min-h-28 place-items-center rounded-2xl border border-dashed border-line bg-bg p-3 text-center text-sm text-muted outline-none focus:border-green"
              >
                {image ? "" : "여기를 누르고 사진을 붙여 넣기"}
              </div>
              {image ? <img src={image} alt="" className="pointer-events-none absolute inset-3 mx-auto max-h-36 rounded-xl object-contain" /> : null}
            </div>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  void readClipboardImage()
                    .then((file) => {
                      if (!file) {
                        setError("복사된 사진이 없습니다. 칸을 누른 뒤 붙여넣기를 다시 하세요.");
                        return;
                      }
                      return compressImage(file).then((url) => {
                        setImage(url);
                        setError("");
                      });
                    })
                    .catch(() => setError("클립보드를 열지 못했습니다. 칸을 길게 눌러 붙여넣기를 고르세요."));
                }}
                className="h-10 flex-1 rounded-full border border-line text-sm font-semibold"
              >
                복사한 사진 넣기
              </button>
              <label className="grid h-10 flex-1 cursor-pointer place-items-center rounded-full border border-line text-sm font-semibold">
                파일에서 고르기
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (!file) return;
                    void compressImage(file).then(setImage).catch(() => setError("이미지를 읽지 못했습니다."));
                  }}
                />
              </label>
            </div>
          </div>
          <label className="block text-sm">
            <span className="font-semibold">제품소개</span>
            <span className="mt-1 block text-muted">아이허브 소개를 그대로 붙이면 코드, 사용법, 부원료, 성분 글로 나눕니다.</span>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              onPaste={(event) => {
                if (!imageFromClipboard(event.clipboardData)) return;
                event.preventDefault();
                void placeClipboardImage(event.clipboardData, setImage, setError);
              }}
              rows={6}
              placeholder={"제품소개\n설탕 무함유\n기본사양\n상품 코드: VMC-47255\n사용법\n...\n기타 부원료\n..."}
              className="mt-2 w-full rounded-2xl border border-line bg-bg px-3 py-2 text-sm"
            />
          </label>
          {error ? <p className="text-sm text-danger">{error}</p> : null}
          <button type="submit" className="h-12 w-full rounded-full bg-green text-sm font-bold text-white">
            분석 글 만들기
          </button>
        </form>
      )}
      <label className="mt-4 block rounded-3xl border border-line bg-surface p-4 text-sm">
        <span className="font-bold">아이허브 추천 코드</span>
        <span className="mt-1 block text-muted">비우면 링크를 그대로 둡니다. 넣으면 제품 링크에 rcode로 붙습니다.</span>
        <input
          value={affiliateCode}
          onChange={(event) => setAffiliateCode(event.target.value)}
          placeholder="추천 코드"
          className="mt-3 h-11 w-full rounded-2xl border border-line bg-bg px-3"
        />
      </label>

      {edit?.type === "guide" ? (
        <GuideEditor
          item={edit.item}
          custom={overridden.guide.has(edit.item.slug)}
          onCancel={() => setEdit(null)}
          onSave={(item) => {
            saveGuide(item);
            setEdit(null);
          }}
          onReset={() => {
            remove("guides", edit.item.slug);
            setEdit(null);
          }}
        />
      ) : null}
      {edit?.type === "ingredient" ? (
        <IngredientEditor
          item={edit.item}
          custom={overridden.ingredient.has(edit.item.slug)}
          onCancel={() => setEdit(null)}
          onSave={(item) => {
            saveIngredient(item);
            setEdit(null);
          }}
          onReset={() => {
            remove("ingredients", edit.item.slug);
            setEdit(null);
          }}
        />
      ) : null}
      {edit?.type === "product" ? (
        <ProductEditor
          item={edit.item}
          custom={overridden.product.has(edit.item.slug)}
          onCancel={() => setEdit(null)}
          onSave={(item) => {
            saveProduct(item);
            setEdit(null);
          }}
          onReset={() => {
            remove("products", edit.item.slug);
            setEdit(null);
          }}
        />
      ) : null}
      {edit?.type === "compare" ? (
        <CompareEditor
          item={edit.item}
          custom={overridden.compare.has(edit.item.slug)}
          onCancel={() => setEdit(null)}
          onSave={(item) => {
            saveCompare(item);
            setEdit(null);
          }}
          onReset={() => {
            remove("compares", edit.item.slug);
            setEdit(null);
          }}
        />
      ) : null}
      {edit?.type === "situation" ? (
        <SituationEditor
          item={edit.item}
          custom={overridden.situation.has(edit.item.slug)}
          onCancel={() => setEdit(null)}
          onSave={(item) => {
            saveSituation(item);
            setEdit(null);
          }}
          onReset={() => {
            remove("situations", edit.item.slug);
            setEdit(null);
          }}
        />
      ) : null}

      {edit ? null : (
        <>
          <Block title="가이드">
            {library.guides.map((item) => (
              <Row
                key={item.slug}
                title={item.title}
                meta={overridden.guide.has(item.slug) ? "수정됨" : "샘플"}
                href={guidePath(item.kind)}
                slug={item.slug}
                onEdit={() => setEdit({ type: "guide", item })}
              />
            ))}
          </Block>
          <Block title="성분">
            {library.ingredients.map((item) => (
              <Row
                key={item.slug}
                title={item.title}
                meta={overridden.ingredient.has(item.slug) ? "수정됨" : "샘플"}
                href="/ingredients/$slug"
                slug={item.slug}
                onEdit={() => setEdit({ type: "ingredient", item })}
              />
            ))}
          </Block>
          <Block title="제품">
            {library.products.map((item) => (
              <Row
                key={item.slug}
                title={`${item.brand} ${item.name}`}
                meta={overridden.product.has(item.slug) ? "직접 등록" : "샘플"}
                href="/products/$slug"
                slug={item.slug}
                onEdit={() => setEdit({ type: "product", item })}
                onDelete={
                  overridden.product.has(item.slug) && !seedProducts.some((sample) => sample.slug === item.slug)
                    ? () => remove("products", item.slug)
                    : undefined
                }
              />
            ))}
          </Block>
          <Block title="비교">
            {library.compares.map((item) => (
              <Row
                key={item.slug}
                title={item.title}
                meta={overridden.compare.has(item.slug) ? "수정됨" : "샘플"}
                href="/compare/$slug"
                slug={item.slug}
                onEdit={() => setEdit({ type: "compare", item })}
              />
            ))}
          </Block>
          <Block title="상황">
            {library.situations.map((item) => (
              <Row
                key={item.slug}
                title={item.title}
                meta={overridden.situation.has(item.slug) ? "수정됨" : "샘플"}
                href="/situations/$slug"
                slug={item.slug}
                onEdit={() => setEdit({ type: "situation", item })}
              />
            ))}
          </Block>
        </>
      )}
      </SignedIn>
    </Shell>
  );
}

function GuideEditor({
  item,
  custom,
  onSave,
  onCancel,
  onReset,
}: {
  item: Guide;
  custom: boolean;
  onSave: (item: Guide) => void;
  onCancel: () => void;
  onReset: () => void;
}) {
  const [title, setTitle] = useState(item.title);
  const [summary, setSummary] = useState(item.summary);
  const [benefits, setBenefits] = useState(item.benefits.map((row) => `${row.title} | ${row.body}`).join("\n"));
  const [dosage, setDosage] = useState(item.dosage.map((row) => `${row.label} | ${row.value}`).join("\n"));
  const [evidence, setEvidence] = useState(item.evidence.join("\n"));
  const [cautions, setCautions] = useState(item.cautions.join("\n"));
  const [forWhom, setForWhom] = useState(item.clinical?.forWhom.join("\n") ?? "");
  const [seeDoctor, setSeeDoctor] = useState(item.clinical?.seeDoctor.join("\n") ?? "");
  const [mechanism, setMechanism] = useState(item.clinical?.mechanism ?? "");
  const [limit, setLimit] = useState(item.clinical?.limit ?? "");

  return (
    <form
      className="mt-6 space-y-3 rounded-3xl border border-line bg-surface p-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({
          ...item,
          title: title.trim() || item.title,
          summary: summary.trim(),
          benefits: splitPair(benefits).map(([label, body]) => ({ title: label, body: body || label })),
          dosage: splitPair(dosage).map(([label, value]) => ({ label, value: value || label })),
          evidence: splitLines(evidence),
          cautions: splitLines(cautions),
          clinical:
            forWhom.trim() || seeDoctor.trim() || mechanism.trim() || limit.trim()
              ? {
                  forWhom: splitLines(forWhom),
                  seeDoctor: splitLines(seeDoctor),
                  mechanism: mechanism.trim(),
                  limit: limit.trim(),
                }
              : undefined,
        });
      }}
    >
      <h2 className="font-bold">{item.title} 수정</h2>
      <Field label="제목" value={title} onChange={setTitle} />
      <Area label="요약" value={summary} onChange={setSummary} />
      <Area label="핵심 카드 (제목 | 설명)" value={benefits} onChange={setBenefits} />
      <Area label="수치 (항목 | 값)" value={dosage} onChange={setDosage} />
      <Area label="근거 (한 줄에 하나)" value={evidence} onChange={setEvidence} />
      <Area label="주의 (한 줄에 하나)" value={cautions} onChange={setCautions} />
      <Area label="적용 대상" value={forWhom} onChange={setForWhom} />
      <Area label="주의" value={seeDoctor} onChange={setSeeDoctor} />
      <Area label="기전" value={mechanism} onChange={setMechanism} />
      <Area label="적용 한계" value={limit} onChange={setLimit} />
      <Actions custom={custom} onCancel={onCancel} onReset={onReset} />
    </form>
  );
}

function IngredientEditor({
  item,
  custom,
  onSave,
  onCancel,
  onReset,
}: {
  item: Ingredient;
  custom: boolean;
  onSave: (item: Ingredient) => void;
  onCancel: () => void;
  onReset: () => void;
}) {
  const [summary, setSummary] = useState(item.summary);
  const [mechanism, setMechanism] = useState(item.mechanism.join("\n"));
  const [evidence, setEvidence] = useState(item.evidence.join("\n"));
  const [doses, setDoses] = useState(item.doses.map((row) => `${row.purpose} | ${row.range} | ${row.note}`).join("\n"));
  const [interactions, setInteractions] = useState(item.interactions.join("\n"));

  return (
    <form
      className="mt-6 space-y-3 rounded-3xl border border-line bg-surface p-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({
          ...item,
          summary: summary.trim(),
          mechanism: splitLines(mechanism),
          evidence: splitLines(evidence),
          doses: splitLines(doses).map((line) => {
            const [purpose, range, note] = line.split("|").map((part) => part.trim());
            return { purpose: purpose || "참고", range: range || "", note: note || "" };
          }),
          interactions: splitLines(interactions),
        });
      }}
    >
      <h2 className="font-bold">{item.title} 성분 수정</h2>
      <Area label="요약" value={summary} onChange={setSummary} />
      <Area label="작용 (한 줄에 하나)" value={mechanism} onChange={setMechanism} />
      <Area label="근거" value={evidence} onChange={setEvidence} />
      <Area label="용량 (목적 | 범위 | 메모)" value={doses} onChange={setDoses} />
      <Area label="상호작용" value={interactions} onChange={setInteractions} />
      <Actions custom={custom} onCancel={onCancel} onReset={onReset} />
    </form>
  );
}

function ProductEditor({
  item,
  custom,
  onSave,
  onCancel,
  onReset,
}: {
  item: Product;
  custom: boolean;
  onSave: (item: Product) => void;
  onCancel: () => void;
  onReset: () => void;
}) {
  const [brand, setBrand] = useState(item.brand);
  const [name, setName] = useState(item.name);
  const [url, setUrl] = useState(item.affiliateUrl);
  const [serving, setServing] = useState(item.serving);
  const [lines, setLines] = useState(item.lines.map((line) => `${line.name} | ${line.amount} | ${line.note}`).join("\n"));
  const [pros, setPros] = useState(item.pros.join("\n"));
  const [cons, setCons] = useState(item.cons.join("\n"));

  return (
    <form
      className="mt-6 space-y-3 rounded-3xl border border-line bg-surface p-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({
          ...item,
          brand: brand.trim() || item.brand,
          name: name.trim() || item.name,
          affiliateUrl: url.trim() || item.affiliateUrl,
          serving: serving.trim() || item.serving,
          lines: splitLines(lines).map((line) => {
            const [label, amount, note] = line.split("|").map((part) => part.trim());
            return { name: label || "성분", amount: amount || "", note: note || "", ingredientSlug: item.lines.find((row) => row.name === label)?.ingredientSlug };
          }),
          pros: splitLines(pros),
          cons: splitLines(cons),
        });
      }}
    >
      <h2 className="font-bold">제품 수정</h2>
      <Field label="브랜드" value={brand} onChange={setBrand} />
      <Field label="제품명" value={name} onChange={setName} />
      <Field label="링크" value={url} onChange={setUrl} />
      <Field label="1회 제공량" value={serving} onChange={setServing} />
      <Area label="성분 (이름 | 함량 | 설명)" value={lines} onChange={setLines} />
      <Area label="장점" value={pros} onChange={setPros} />
      <Area label="한계" value={cons} onChange={setCons} />
      <Actions custom={custom} onCancel={onCancel} onReset={onReset} />
    </form>
  );
}

function Actions({ custom, onCancel, onReset }: { custom: boolean; onCancel: () => void; onReset: () => void }) {
  return (
    <div className="flex flex-col gap-2">
      <button type="submit" className="h-12 rounded-full bg-green text-sm font-bold text-white">
        저장
      </button>
      <button type="button" onClick={onCancel} className="h-11 rounded-full border border-line text-sm font-semibold">
        취소
      </button>
      {custom ? (
        <button type="button" onClick={onReset} className="h-11 rounded-full text-sm font-semibold text-danger">
          샘플로 되돌리기
        </button>
      ) : null}
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="text-sm font-bold text-muted">{title}</h2>
      <div className="mt-2 overflow-hidden rounded-3xl border border-line bg-surface px-4">{children}</div>
    </section>
  );
}

function Row({
  title,
  meta,
  href,
  slug,
  onEdit,
  onDelete,
}: {
  title: string;
  meta: string;
  href: "/vitamins/$slug" | "/minerals/$slug" | "/functions/$slug" | "/ingredients/$slug" | "/products/$slug" | "/compare/$slug" | "/situations/$slug";
  slug: string;
  onEdit: () => void;
  onDelete?: () => void;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-line py-3 last:border-0">
      <Link to={href} params={{ slug }} className="min-w-0 flex-1">
        <span className="block font-semibold">{title}</span>
        <span className="mt-1 block text-xs text-muted">{meta}</span>
      </Link>
      {onDelete ? (
        <button type="button" onClick={onDelete} className="h-10 shrink-0 rounded-full px-3 text-sm font-bold text-danger">
          삭제
        </button>
      ) : null}
      <button type="button" onClick={onEdit} className="h-10 shrink-0 rounded-full bg-leaf px-3 text-sm font-bold text-green-deep">
        수정
      </button>
    </div>
  );
}

function Count({ n, label }: { n: number; label: string }) {
  return (
    <div className="rounded-2xl bg-leaf py-3">
      <p className="text-xl font-extrabold text-green-deep">{n}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} className="h-11 w-full rounded-2xl border border-line bg-bg px-3" />
    </label>
  );
}

function Area({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={4} className="w-full rounded-2xl border border-line bg-bg px-3 py-2" />
    </label>
  );
}

function CompareEditor({
  item,
  custom,
  onSave,
  onCancel,
  onReset,
}: {
  item: CompareBoard;
  custom: boolean;
  onSave: (item: CompareBoard) => void;
  onCancel: () => void;
  onReset: () => void;
}) {
  const [summary, setSummary] = useState(item.summary);
  const [checklist, setChecklist] = useState(item.checklist.join("\n"));
  const [caution, setCaution] = useState(item.caution);

  return (
    <form
      className="mt-6 space-y-3 rounded-3xl border border-line bg-surface p-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({ ...item, summary: summary.trim(), checklist: splitLines(checklist), caution: caution.trim() });
      }}
    >
      <h2 className="font-bold">{item.title} 수정</h2>
      <Area label="요약" value={summary} onChange={setSummary} />
      <Area label="고르기 전에 (한 줄에 하나)" value={checklist} onChange={setChecklist} />
      <Area label="주의" value={caution} onChange={setCaution} />
      <Actions custom={custom} onCancel={onCancel} onReset={onReset} />
    </form>
  );
}

function SituationEditor({
  item,
  custom,
  onSave,
  onCancel,
  onReset,
}: {
  item: Situation;
  custom: boolean;
  onSave: (item: Situation) => void;
  onCancel: () => void;
  onReset: () => void;
}) {
  const [summary, setSummary] = useState(item.summary);
  const [first, setFirst] = useState(item.first.join("\n"));
  const [avoid, setAvoid] = useState(item.avoid.join("\n"));

  return (
    <form
      className="mt-6 space-y-3 rounded-3xl border border-line bg-surface p-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({ ...item, summary: summary.trim(), first: splitLines(first), avoid: splitLines(avoid) });
      }}
    >
      <h2 className="font-bold">{item.title} 수정</h2>
      <Area label="요약" value={summary} onChange={setSummary} />
      <Area label="먼저 확인" value={first} onChange={setFirst} />
      <Area label="이렇게 사용하지 마세요" value={avoid} onChange={setAvoid} />
      <Actions custom={custom} onCancel={onCancel} onReset={onReset} />
    </form>
  );
}

function splitLines(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitPair(value: string) {
  return splitLines(value).map((line) => {
    const [left, ...rest] = line.split("|");
    return [left.trim(), rest.join("|").trim()] as const;
  });
}

function imageFromClipboard(data: DataTransfer) {
  const file = [...data.files].find((item) => item.type.startsWith("image/") || /\.(png|jpe?g|webp|gif|heic)$/i.test(item.name));
  if (file) return file;
  const item = [...data.items].find((entry) => entry.type.startsWith("image/"));
  return item?.getAsFile() ?? null;
}

function placeClipboardImage(data: DataTransfer, setImage: (value: string) => void, setError: (value: string) => void) {
  const file = imageFromClipboard(data);
  const pasted = `${data.getData("text/html")} ${data.getData("text/plain")}`;
  const dataUrl = pasted.match(/data:image\/[a-zA-Z0-9.+-]+;base64,[a-zA-Z0-9+/=]+/)?.[0];
  const job = file ? compressImage(file) : dataUrl ? fetch(dataUrl).then((response) => response.blob()).then(compressImage) : null;
  if (!job) {
    setError("복사된 사진이 없습니다. 사진을 복사한 뒤 칸에서 붙여넣기 하세요.");
    return;
  }
  void job.then((url) => {
    setImage(url);
    setError("");
  }).catch(() => setError("이미지를 읽지 못했습니다."));
}

async function readClipboardImage() {
  if (!navigator.clipboard?.read) return null;
  const items = await navigator.clipboard.read();
  for (const item of items) {
    const type = item.types.find((entry) => entry.startsWith("image/"));
    if (!type) continue;
    return item.getType(type);
  }
  return null;
}

function compressImage(file: Blob) {
  return new Promise<string>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const max = 800;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error("canvas"));
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.72));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("image"));
    };
    img.src = url;
  });
}
