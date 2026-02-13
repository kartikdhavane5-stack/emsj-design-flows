import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, ClipboardList, AlertTriangle, Truck, Menu } from 'lucide-react';
import clsx from 'clsx';
import { useState } from 'react';

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // In a real app, these counts would come from a context or prop
  const navItems = [
    { name: 'New Orders', path: '/', icon: LayoutDashboard, count: 5 },
    { name: 'Assigned', path: '/assigned', icon: ClipboardList, count: 12 },
    { name: 'Escalation', path: '/escalation', icon: AlertTriangle, count: 3 },
    { name: 'Shipment', path: '/shipment', icon: Truck, count: 8 },
  ];

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Sidebar */}
      <aside 
        className={clsx(
          "bg-white border-r border-gray-200 transition-all duration-300 flex flex-col fixed h-full z-10",
          isSidebarOpen ? "w-64" : "w-20"
        )}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
          {isSidebarOpen && <span className="font-bold text-xl text-blue-600 truncate">Janaees CSR</span>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg">
            <Menu size={20} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => clsx(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors group relative",
                isActive ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon size={20} className="shrink-0" />
              {isSidebarOpen ? (
                <>
                  <span className="font-medium flex-1 truncate">{item.name}</span>
                  {item.count > 0 && (
                    <span className={clsx(
                      "text-xs px-2 py-0.5 rounded-full",
                      item.name === 'Escalation' ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"
                    )}>
                      {item.count}
                    </span>
                  )}
                </>
              ) : (
                item.count > 0 && (
                   <span className={clsx(
                      "absolute top-2 right-2 w-2 h-2 rounded-full",
                      item.name === 'Escalation' ? "bg-red-500" : "bg-blue-500"
                    )} />
                )
              )}
            </NavLink>
          ))}
        </nav>
        
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold shrink-0">
              JS
            </div>
            {isSidebarOpen && (
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-medium truncate">Jane Doe</span>
                <span className="text-xs text-gray-500 truncate">CSR Agent</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className={clsx(
        "flex-1 overflow-auto transition-all duration-300 flex flex-col",
        isSidebarOpen ? "ml-64" : "ml-20"
      )}>
        <div className="p-8 max-w-7xl mx-auto flex-1 w-full">
          <Outlet />
        </div>
        
        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-4 px-8 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <div className="mb-2 md:mb-0">
              &copy; {new Date().getFullYear()} Janaees. All rights reserved.
            </div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Support</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Layout;
