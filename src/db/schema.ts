/**
 * DB 스키마 (Supabase PostgreSQL + Drizzle).
 * 변경 후 `npm run db:generate` → drizzle/ 에 마이그레이션 SQL 생성 → `npm run db:migrate`.
 * 사용자 계정은 Supabase Auth(auth.users)가 관리하고, profiles.id 가 그 id를 그대로 쓴다.
 */
import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  smallint,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
};

export const roleEnum = pgEnum("role", ["student", "admin"]);
export const productTypeEnum = pgEnum("product_type", ["course", "ebook", "live"]);
export const productStatusEnum = pgEnum("product_status", ["draft", "published", "archived"]);
export const orderStatusEnum = pgEnum("order_status", ["pending", "paid", "cancelled", "refunded", "partial_refunded"]);
export const boardKindEnum = pgEnum("board_kind", ["column", "community", "assignment"]);
export const postStatusEnum = pgEnum("post_status", ["draft", "published", "hidden"]);
export const submissionStatusEnum = pgEnum("submission_status", ["draft", "submitted", "reviewed"]);

/* ───────── 회원 ───────── */

export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey(), // = auth.users.id
  email: text("email").notNull(),
  name: text("name").notNull(),
  phone: text("phone"),
  role: roleEnum("role").default("student").notNull(),
  marketingConsent: boolean("marketing_consent").default(false).notNull(),
  /** 동시 로그인 1기기 제한: 가장 최근 로그인 세션 id만 유효 */
  activeSessionId: text("active_session_id"),
  ...timestamps,
});

/* ───────── 상품 ───────── */

export const products = pgTable(
  "products",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    type: productTypeEnum("type").notNull(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    summary: text("summary").notNull(),
    description: text("description").notNull(), // 에디터 HTML
    listPrice: integer("list_price").notNull(),
    price: integer("price").notNull(),
    thumbnail: text("thumbnail"),
    status: productStatusEnum("status").default("draft").notNull(),
    /** 강의: 수강 기간(일). null = 무제한 */
    accessDays: integer("access_days"),
    /** SEO 패널 */
    metaTitle: text("meta_title"),
    metaDescription: text("meta_description"),
    ogImage: text("og_image"),
    faqs: jsonb("faqs").$type<{ question: string; answer: string }[]>().default([]).notNull(),
    /** 유형별 추가 정보 (전자책 페이지 수·목차, 대상 수강생 등) */
    extra: jsonb("extra").$type<Record<string, unknown>>().default({}).notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [uniqueIndex("products_type_slug_idx").on(t.type, t.slug)],
);

/** 번들: 하나의 상품 구매로 여러 상품 수강권 지급 */
export const bundleItems = pgTable(
  "bundle_items",
  {
    bundleId: uuid("bundle_id").references(() => products.id, { onDelete: "cascade" }).notNull(),
    productId: uuid("product_id").references(() => products.id, { onDelete: "cascade" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.bundleId, t.productId] })],
);

/* ───────── 강의 ───────── */

export const courseSections = pgTable("course_sections", {
  id: uuid("id").primaryKey().defaultRandom(),
  productId: uuid("product_id").references(() => products.id, { onDelete: "cascade" }).notNull(),
  title: text("title").notNull(),
  position: integer("position").notNull(),
});

export const lessons = pgTable("lessons", {
  id: uuid("id").primaryKey().defaultRandom(),
  sectionId: uuid("section_id").references(() => courseSections.id, { onDelete: "cascade" }).notNull(),
  title: text("title").notNull(),
  position: integer("position").notNull(),
  vimeoId: text("vimeo_id"),
  durationSec: integer("duration_sec").default(0).notNull(),
  isPreview: boolean("is_preview").default(false).notNull(),
  /** 첨부 자료 (R2 object key 목록) */
  attachments: jsonb("attachments").$type<{ name: string; key: string }[]>().default([]).notNull(),
});

export const lessonProgress = pgTable(
  "lesson_progress",
  {
    userId: uuid("user_id").references(() => profiles.id, { onDelete: "cascade" }).notNull(),
    lessonId: uuid("lesson_id").references(() => lessons.id, { onDelete: "cascade" }).notNull(),
    positionSec: integer("position_sec").default(0).notNull(),
    completed: boolean("completed").default(false).notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.lessonId] })],
);

/* ───────── 전자책 ───────── */

export const ebookFiles = pgTable("ebook_files", {
  id: uuid("id").primaryKey().defaultRandom(),
  productId: uuid("product_id").references(() => products.id, { onDelete: "cascade" }).notNull(),
  /** R2 비공개 버킷 object key (원본). 다운로드 시 구매자 워터마크본을 생성 */
  r2Key: text("r2_key").notNull(),
  sampleR2Key: text("sample_r2_key"),
  pages: integer("pages"),
  version: integer("version").default(1).notNull(),
  ...timestamps,
});

/* ───────── 라이브 ───────── */

export const liveSessions = pgTable("live_sessions", {
  id: uuid("id").primaryKey().defaultRandom(),
  productId: uuid("product_id").references(() => products.id, { onDelete: "cascade" }).notNull(),
  startAt: timestamp("start_at", { withTimezone: true }).notNull(),
  durationMin: integer("duration_min").notNull(),
  capacity: integer("capacity").notNull(),
  zoomMeetingId: text("zoom_meeting_id"),
  /** 녹화본 → VOD (Vimeo) */
  recordingVimeoId: text("recording_vimeo_id"),
  ...timestamps,
});

export const liveRegistrations = pgTable(
  "live_registrations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    sessionId: uuid("session_id").references(() => liveSessions.id, { onDelete: "cascade" }).notNull(),
    userId: uuid("user_id").references(() => profiles.id, { onDelete: "cascade" }).notNull(),
    /** Zoom 개인 참가 링크 */
    joinUrl: text("join_url"),
    ...timestamps,
  },
  (t) => [uniqueIndex("live_reg_unique").on(t.sessionId, t.userId)],
);

/* ───────── 주문·결제·수강권 ───────── */

export const coupons = pgTable("coupons", {
  id: uuid("id").primaryKey().defaultRandom(),
  code: text("code").notNull().unique(),
  /** 정액(원) 또는 정률(%) 중 하나 */
  amountOff: integer("amount_off"),
  percentOff: smallint("percent_off"),
  productId: uuid("product_id").references(() => products.id), // null = 전체 상품
  maxRedemptions: integer("max_redemptions"),
  redeemedCount: integer("redeemed_count").default(0).notNull(),
  startsAt: timestamp("starts_at", { withTimezone: true }),
  expiresAt: timestamp("expires_at", { withTimezone: true }),
  ...timestamps,
});

export const orders = pgTable(
  "orders",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    /** 토스페이먼츠 orderId (고유 문자열) */
    orderNo: text("order_no").notNull().unique(),
    userId: uuid("user_id").references(() => profiles.id).notNull(),
    productId: uuid("product_id").references(() => products.id).notNull(),
    couponId: uuid("coupon_id").references(() => coupons.id),
    amount: integer("amount").notNull(),
    discount: integer("discount").default(0).notNull(),
    status: orderStatusEnum("status").default("pending").notNull(),
    /** 청약철회 제한 고지 동의 시각 (법적 증빙) */
    withdrawalNoticeAgreedAt: timestamp("withdrawal_notice_agreed_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("orders_user_idx").on(t.userId)],
);

export const payments = pgTable("payments", {
  id: uuid("id").primaryKey().defaultRandom(),
  orderId: uuid("order_id").references(() => orders.id).notNull(),
  provider: text("provider").default("tosspayments").notNull(),
  paymentKey: text("payment_key").notNull().unique(),
  method: text("method"),
  amount: integer("amount").notNull(),
  approvedAt: timestamp("approved_at", { withTimezone: true }),
  cancelledAmount: integer("cancelled_amount").default(0).notNull(),
  receiptUrl: text("receipt_url"),
  raw: jsonb("raw"), // 결제사 응답 원문 (분쟁 대응용)
  ...timestamps,
});

/** 수강권·열람권. 접근 권한 판단의 유일한 기준 */
export const entitlements = pgTable(
  "entitlements",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => profiles.id, { onDelete: "cascade" }).notNull(),
    productId: uuid("product_id").references(() => products.id).notNull(),
    orderId: uuid("order_id").references(() => orders.id),
    startsAt: timestamp("starts_at", { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }), // null = 무제한
    revokedAt: timestamp("revoked_at", { withTimezone: true }), // 환불 시
    /** 첫 수강·다운로드 시각 (청약철회 제한 판단) */
    firstAccessedAt: timestamp("first_accessed_at", { withTimezone: true }),
  },
  (t) => [index("entitlements_user_idx").on(t.userId), uniqueIndex("entitlements_unique").on(t.userId, t.productId)],
);

/* ───────── 게시판 ───────── */

export const boards = pgTable("boards", {
  id: uuid("id").primaryKey().defaultRandom(),
  kind: boardKindEnum("kind").notNull(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  /** 과제 게시판은 특정 강의에 속함 */
  productId: uuid("product_id").references(() => products.id),
});

/** 칼럼(공개, SEO)·커뮤니티(회원) 글 */
export const posts = pgTable(
  "posts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    boardId: uuid("board_id").references(() => boards.id).notNull(),
    authorId: uuid("author_id").references(() => profiles.id).notNull(),
    slug: text("slug"),
    title: text("title").notNull(),
    /** AEO/GEO 결론 요약 (칼럼) */
    answer: text("answer"),
    keyPoints: jsonb("key_points").$type<string[]>().default([]).notNull(),
    category: text("category"),
    bodyHtml: text("body_html").notNull(),
    thumbnail: text("thumbnail"),
    sources: jsonb("sources").$type<{ title: string; url: string }[]>().default([]).notNull(),
    faqs: jsonb("faqs").$type<{ question: string; answer: string }[]>().default([]).notNull(),
    relatedProductIds: jsonb("related_product_ids").$type<string[]>().default([]).notNull(),
    metaTitle: text("meta_title"),
    metaDescription: text("meta_description"),
    status: postStatusEnum("status").default("draft").notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [uniqueIndex("posts_board_slug_idx").on(t.boardId, t.slug), index("posts_published_idx").on(t.publishedAt)],
);

export const assignments = pgTable("assignments", {
  id: uuid("id").primaryKey().defaultRandom(),
  productId: uuid("product_id").references(() => products.id, { onDelete: "cascade" }).notNull(),
  lessonId: uuid("lesson_id").references(() => lessons.id),
  title: text("title").notNull(),
  instructionsHtml: text("instructions_html").notNull(),
  dueAt: timestamp("due_at", { withTimezone: true }),
  position: integer("position").notNull(),
});

/** 과제 제출물: 본인 + 관리자만 열람 (Supabase RLS로 강제) */
export const submissions = pgTable(
  "submissions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    assignmentId: uuid("assignment_id").references(() => assignments.id, { onDelete: "cascade" }).notNull(),
    userId: uuid("user_id").references(() => profiles.id, { onDelete: "cascade" }).notNull(),
    title: text("title").notNull(),
    bodyHtml: text("body_html").notNull(),
    status: submissionStatusEnum("status").default("draft").notNull(),
    /** 수강생이 공개(커뮤니티 게시) 동의 */
    shareConsent: boolean("share_consent").default(false).notNull(),
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("submissions_user_idx").on(t.userId)],
);

/** 게시글·제출물 공용 댓글 (관리자 피드백 포함) */
export const comments = pgTable("comments", {
  id: uuid("id").primaryKey().defaultRandom(),
  postId: uuid("post_id").references(() => posts.id, { onDelete: "cascade" }),
  submissionId: uuid("submission_id").references(() => submissions.id, { onDelete: "cascade" }),
  authorId: uuid("author_id").references(() => profiles.id).notNull(),
  bodyHtml: text("body_html").notNull(),
  isFeedback: boolean("is_feedback").default(false).notNull(),
  ...timestamps,
});

export const attachments = pgTable("attachments", {
  id: uuid("id").primaryKey().defaultRandom(),
  ownerId: uuid("owner_id").references(() => profiles.id).notNull(),
  postId: uuid("post_id").references(() => posts.id, { onDelete: "cascade" }),
  submissionId: uuid("submission_id").references(() => submissions.id, { onDelete: "cascade" }),
  r2Key: text("r2_key").notNull(),
  fileName: text("file_name").notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  mimeType: text("mime_type").notNull(),
  ...timestamps,
});

/* ───────── 후기 ───────── */

export const reviews = pgTable(
  "reviews",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    productId: uuid("product_id").references(() => products.id, { onDelete: "cascade" }).notNull(),
    userId: uuid("user_id").references(() => profiles.id, { onDelete: "cascade" }).notNull(),
    rating: smallint("rating").notNull(),
    body: text("body").notNull(),
    isVisible: boolean("is_visible").default(true).notNull(),
    ...timestamps,
  },
  (t) => [uniqueIndex("reviews_unique").on(t.productId, t.userId)],
);
