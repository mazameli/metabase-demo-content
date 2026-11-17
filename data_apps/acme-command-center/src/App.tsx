import { StaticQuestion } from "@metabase/embedding-sdk-react";
import { useState } from "react";

// Saved questions in the app's own collection (collections/data_apps/
// data_app__acme_command_center), by entity ID. A data app can only read
// questions in its collection, so these are copies of the Acme Analytics ones.
const QUESTIONS = {
  totalRevenue: "CI5_w4JmlxcWa9vA3sijY",
  orders: "rauDqsYODuSXnjgBCx_kY",
  averageOrderValue: "KaLuRIumf3koqPK1cgaLS",
  revenueByMonth: "ZGvTUimh9oWwW0CMk3DQR",
  revenueByCategory: "d09Yj8mM61OsVoALyNVRr",
  topProducts: "TS6bdvutoxX_lh8aTu48I",
  newCustomers: "qLuYPKqPqGNa37QCZsLNi",
  customersBySource: "G-wAroMuJhR8_bF0ZZpHm",
  customersByState: "gJyGy_oWbcT5fJpgy9YBi",
  revenueBySource: "NkDN_LhK8MMQWzKR5hoC3",
  ratingByCategory: "P2eD-uqaS4fA3tHD9Nm08",
  productsByCategory: "dw4-csJIug42zHd7tJYvN",
  reviewsPerMonth: "Ak8tUwo8CvGcYzGWB2OWt",
  lowestRated: "qwDtttuqDMHFQxziD83dX",
} as const;

type Tile = {
  title: string;
  questionId: string;
  // Grid columns out of 12.
  span: number;
  height: number;
};

type Tab = {
  id: string;
  label: string;
  summary: string;
  tiles: Tile[];
};

const TABS: Tab[] = [
  {
    id: "sales",
    label: "Sales",
    summary: "Revenue, orders, and the products driving them.",
    tiles: [
      { title: "Total revenue", questionId: QUESTIONS.totalRevenue, span: 4, height: 120 },
      { title: "Orders", questionId: QUESTIONS.orders, span: 4, height: 120 },
      { title: "Average order value", questionId: QUESTIONS.averageOrderValue, span: 4, height: 120 },
      { title: "Revenue by month", questionId: QUESTIONS.revenueByMonth, span: 8, height: 320 },
      { title: "Revenue by category", questionId: QUESTIONS.revenueByCategory, span: 4, height: 320 },
      { title: "Top 10 products by revenue", questionId: QUESTIONS.topProducts, span: 12, height: 360 },
    ],
  },
  {
    id: "customers",
    label: "Customers",
    summary: "Growth, acquisition channels, and geography.",
    tiles: [
      { title: "New customers by month", questionId: QUESTIONS.newCustomers, span: 7, height: 320 },
      { title: "Customers by source", questionId: QUESTIONS.customersBySource, span: 5, height: 320 },
      { title: "Customers by state", questionId: QUESTIONS.customersByState, span: 7, height: 360 },
      { title: "Revenue by source", questionId: QUESTIONS.revenueBySource, span: 5, height: 360 },
    ],
  },
  {
    id: "product",
    label: "Product",
    summary: "How customers rate the catalog.",
    tiles: [
      { title: "Average rating by category", questionId: QUESTIONS.ratingByCategory, span: 6, height: 300 },
      { title: "Products by category", questionId: QUESTIONS.productsByCategory, span: 6, height: 300 },
      { title: "Reviews per month", questionId: QUESTIONS.reviewsPerMonth, span: 12, height: 280 },
      { title: "Lowest-rated products", questionId: QUESTIONS.lowestRated, span: 12, height: 420 },
    ],
  },
];

const COLORS = {
  page: "#f5f7fa",
  card: "#ffffff",
  border: "#e3e8ef",
  text: "#1f2937",
  muted: "#6b7280",
  brand: "#4D96FF",
};

function TileCard({ tile }: { tile: Tile }) {
  return (
    <section
      style={{
        gridColumn: `span ${tile.span}`,
        background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 12,
        padding: 16,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        minWidth: 0,
      }}
    >
      <h2 style={{ margin: 0, fontSize: 14, fontWeight: 600, color: COLORS.muted }}>
        {tile.title}
      </h2>
      <StaticQuestion
        questionId={tile.questionId}
        height={`${tile.height}px`}
        width="100%"
        withChartTypeSelector={false}
      />
    </section>
  );
}

export default function App() {
  const [activeTabId, setActiveTabId] = useState(TABS[0].id);
  const activeTab = TABS.find((tab) => tab.id === activeTabId) ?? TABS[0];

  return (
    <div
      style={{
        minHeight: "100vh",
        boxSizing: "border-box",
        padding: 32,
        background: COLORS.page,
        color: COLORS.text,
        fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
      }}
    >
      <header style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>Acme Command Center</h1>
        <p style={{ margin: "4px 0 20px", color: COLORS.muted }}>
          {activeTab.summary}
        </p>
        <nav role="tablist" style={{ display: "flex", gap: 8 }}>
          {TABS.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTabId(tab.id)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 999,
                  border: `1px solid ${isActive ? COLORS.brand : COLORS.border}`,
                  background: isActive ? COLORS.brand : COLORS.card,
                  color: isActive ? "#ffffff" : COLORS.text,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main
        key={activeTab.id}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
          gap: 16,
        }}
      >
        {activeTab.tiles.map((tile) => (
          <TileCard key={tile.questionId} tile={tile} />
        ))}
      </main>
    </div>
  );
}
