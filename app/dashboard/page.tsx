import { Card } from "@/app/ui/dashboard/cards";
import RevenueChart from "@/app/ui/dashboard/revenue-chart";
import LatestInvoices from "@/app/ui/dashboard/latest-invoices";
import { customers, invoices ,revenue } from "../lib/placeholder-data";
import { lusitana } from "@/app/ui/fonts";

export default async function Page() {
    const revenueData = revenue;
    // Mapeamos las facturas para agregarles la información del cliente

    const lastInvoices = invoices.map((invoice) => {
        // Buscamos el cliente que coincida con el customer_id de la factura
        const customer = customers.find((c) => c.id === invoice.customer_id);
        return {
            ...invoice,
            id: invoice.customer_id + invoice.date, // Generamos un id único temporal
            name: customer?.name || 'Unknown',
            email: customer?.email || '',
            image_url: customer?.image_url || '/customers/default.png',
            // Opcional: formatear el monto a moneda si el componente lo espera como string
            amount: `$${(invoice.amount / 100).toFixed(2)}`, 
        };
    }).slice(0, 5); //Primeras 5

    const cardData = {
        totalPaidInvoices: invoices.filter((inv) => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0) / 100,
        totalPendingInvoices: invoices.filter((inv) => inv.status === 'pending').reduce((sum, inv) => sum + inv.amount, 0) / 100,
        numberOfInvoices: invoices.length,
        numberOfCustomers: customers.length,
    };

    return (
    <main>
        <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
        </h1>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Collected" value={cardData.totalPaidInvoices} type="collected" /> 
        <Card title="Pending" value={cardData.totalPendingInvoices} type="pending" /> 
        <Card title="Total Invoices" value={cardData.numberOfInvoices} type="invoices" /> 
        <Card
        title="Total Customers"
        value={cardData.numberOfCustomers}
        type="customers"
        /> 
    </div>
    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        <RevenueChart revenue={revenueData}  />
        <LatestInvoices latestInvoices={lastInvoices} />
    </div>
    </main>
    );
}
