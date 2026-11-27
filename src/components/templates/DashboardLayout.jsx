export default function DashboardLayout({ header, sidebar, children }) {
  return (
    <div className="dashboard-layout">
      <div className="dashboard-layout__header">{header}</div>
      {sidebar}
      <main className="dashboard-layout__main">{children}</main>
    </div>
  );
}
