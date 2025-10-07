import Layout from "./components/Layout";
import StatCard from "./components/StatCard";
import Chart from "./components/Chart";
import RevenueBarChart from "./components/BarChart";
import OrdersTable from "./components/OrdersTable";
import ProductPieChart from "./components/PieChart";

export default function HomePage() {
  return (
    <Layout>
      {/* کارت‌های آماری */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Sales"
          value="$12,450"
          change="+12.5%"
          isPositive={true}
        />
        <StatCard
          title="New Users"
          value="1,230"
          change="+8.2%"
          isPositive={true}
        />
        <StatCard
          title="Refunds"
          value="320"
          change="-2.3%"
          isPositive={false}
        />
      </div>

      {/* نمودار خطی فروش */}
      <Chart />

      {/* نمودار میله‌ای درآمد و کاربران */}
      <RevenueBarChart />

      {/* نمودار دایره‌ای سهم دسته‌بندی محصولات */}
      <ProductPieChart />

      {/* جدول سفارش‌ها */}
      <OrdersTable />
    </Layout>
  );
}
