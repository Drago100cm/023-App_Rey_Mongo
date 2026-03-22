import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layout
import Layout from '../modules/app/components/Layout.jsx';

// Pages internas
import DashboardPage from '../modules/app/pages/dashboardPage.jsx';
import ProductsPage from '../modules/product/pages/productPage.jsx';
import ProvidersPage from '../modules/provider/pages/providerPage.jsx';

import UsersPage from '../modules/user/pages/userPage.jsx';
import UserPostsDetail from '../modules/user/pages/userPostsDetail.jsx';
import UserPostComments from '../modules/user/pages/userPostComments.jsx';

import RolePage from '../modules/role/pages/rolePage.jsx';
import Permspage from '../modules/permits/page/permsPage.jsx';

// Northwind Pages
import CustomersPage from '../modules/northwind/customers/pages/customersPage.jsx';
import OrdersPage from '../modules/northwind/orders/pages/ordersPage.jsx';
import EmployeesPage from '../modules/northwind/employees/pages/employeesPage.jsx';
import ProductsNorthwindPage from '../modules/northwind/products/pages/productsNorthwindPage.jsx';
import SuppliersNorthwindPage from '../modules/northwind/suppliers/pages/suppliersPage.jsx';
import CategoriesPage from '../modules/northwind/categories/pages/categoriesPage.jsx';
import ShippersPage from '../modules/northwind/shippers/pages/shippersPage.jsx';
import OrderDetailsPage from '../modules/northwind/orderDetails/pages/orderDetailsPage.jsx';
import TerritoriesPage from '../modules/northwind/territories/pages/territoriesPage.jsx';
import RegionsPage from '../modules/northwind/regions/pages/regionsPage.jsx';
import CustomerDemographicsPage from '../modules/northwind/customerDemographics/pages/customerDemographicsPage.jsx';
import CustomerCustomerDemoPage from '../modules/northwind/customerCustomerDemo/pages/customerCustomerDemoPage.jsx';
import EmployeeTerritoriesPage from '../modules/northwind/employeeTerritories/pages/employeeTerritoriesPage.jsx';

import CreatePurchaseRequest from '../modules/provider/pages/pdf.jsx';
// Pages públicas
import LoginPage from '../modules/app/pages/LoginPage.jsx';
import RegisterPage from '../modules/app/pages/RegisterPage.jsx';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Rutas públicas sin layout */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Todas las demás rutas con Layout y Sidebar */}
        <Route element={<Layout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />

          {/* Productos */}
          <Route path="/productos" element={<ProductsPage />} />

          {/* Proveedores */}
          <Route path="/proveedores" element={<ProvidersPage />} />

          {/* Usuarios */}
          <Route path="/usuarios" element={<UsersPage />} />
          <Route path="/usuario/:userId" element={<UserPostsDetail />} />
          <Route path="/usuario/:userId/post/:postId" element={<UserPostComments />} />

          {/* Roles y Permisos */}
          <Route path="/roles" element={<RolePage />} />
          <Route path="/perms" element={<Permspage />} />

          {/* Northwind - Clientes, Órdenes, Empleados */}
          <Route path="/clientes" element={<CustomersPage />} />
          <Route path="/ordenes" element={<OrdersPage />} />
          <Route path="/empleados" element={<EmployeesPage />} />

          {/* Northwind - Productos, Proveedores, Categorías */}
          <Route path="/productos-northwind" element={<ProductsNorthwindPage />} />
          <Route path="/proveedores-northwind" element={<SuppliersNorthwindPage />} />
          <Route path="/categorias" element={<CategoriesPage />} />
          <Route
            path="/purchase-request/create/:supplierId"
            element={<CreatePurchaseRequest />}
          />

          {/* Northwind - Transportistas, Territorios, Regiones, Detalles */}
          <Route path="/transportistas" element={<ShippersPage />} />
          <Route path="/territorios" element={<TerritoriesPage />} />
          <Route path="/regiones" element={<RegionsPage />} />
          <Route path="/detalles-ordenes" element={<OrderDetailsPage />} />

          {/* Northwind - Relaciones */}
          <Route path="/demografias-clientes" element={<CustomerDemographicsPage />} />
          <Route path="/cliente-demografias" element={<CustomerCustomerDemoPage />} />
          <Route path="/empleado-territorios" element={<EmployeeTerritoriesPage />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
