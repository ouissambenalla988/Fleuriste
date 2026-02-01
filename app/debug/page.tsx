"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DebugPage() {
  const [apiStatus, setApiStatus] = useState({
    products: { status: "checking", data: null as any },
    categories: { status: "checking", data: null as any },
    services: { status: "checking", data: null as any },
  });

  const checkApis = async () => {
    try {
      const results = {
        products: { status: "checking", data: null as any },
        categories: { status: "checking", data: null as any },
        services: { status: "checking", data: null as any },
      };

      // Check products API
      try {
        const productsRes = await fetch("/api/products?featured=true&active=true");
        const productsData = await productsRes.json();
        results.products = {
          status: productsRes.ok ? "✅ OK" : `❌ ${productsRes.status}`,
          data: productsData,
        };
      } catch (e) {
        results.products = { status: "❌ Error", data: String(e) };
      }

      // Check categories API
      try {
        const categoriesRes = await fetch("/api/categories");
        const categoriesData = await categoriesRes.json();
        results.categories = {
          status: categoriesRes.ok ? "✅ OK" : `❌ ${categoriesRes.status}`,
          data: categoriesData,
        };
      } catch (e) {
        results.categories = { status: "❌ Error", data: String(e) };
      }

      // Check services API
      try {
        const servicesRes = await fetch("/api/services");
        const servicesData = await servicesRes.json();
        results.services = {
          status: servicesRes.ok ? "✅ OK" : `❌ ${servicesRes.status}`,
          data: servicesData,
        };
      } catch (e) {
        results.services = { status: "❌ Error", data: String(e) };
      }

      setApiStatus(results);
      console.log("API Status:", results);
    } catch (error) {
      console.error("Error checking APIs:", error);
    }
  };

  useEffect(() => {
    checkApis();
  }, []);

  const DataDisplay = ({ title, status, data }: any) => (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle className="text-sm">{title}</CardTitle>
        <p className="text-xs mt-2">{status}</p>
      </CardHeader>
      <CardContent>
        <pre className="text-xs bg-muted p-2 rounded overflow-auto max-h-64">
          {JSON.stringify(data, null, 2)}
        </pre>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">🔍 Debug Panel</h1>
        
        <Button onClick={checkApis} className="mb-6">
          🔄 Refresh APIs
        </Button>

        <div className="space-y-4">
          <DataDisplay
            title="📦 Products API (/api/products?featured=true&active=true)"
            status={apiStatus.products.status}
            data={apiStatus.products.data}
          />
          <DataDisplay
            title="🏷️ Categories API (/api/categories)"
            status={apiStatus.categories.status}
            data={apiStatus.categories.data}
          />
          <DataDisplay
            title="🛠️ Services API (/api/services)"
            status={apiStatus.services.status}
            data={apiStatus.services.data}
          />
        </div>

        <div className="mt-8 p-4 bg-muted rounded">
          <h2 className="font-semibold mb-2">💡 Tips:</h2>
          <ul className="text-sm space-y-1 list-disc list-inside">
            <li>If any API returns error, check the database connection</li>
            <li>If APIs return empty arrays [], ensure data exists in database with correct flags (featured=1, active=1)</li>
            <li>If data format looks wrong, check the API response type conversions</li>
            <li>Open browser console (F12) to see detailed logs with ✅ and ❌ indicators</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
