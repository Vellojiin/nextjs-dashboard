import CustomersTable from "@/app/ui/customers/table";
import { customers } from "@/app/lib/placeholder-data";

export default function Page() {

    return (
    <main>
        {/*Renderiza el UI de CustomerTable pasando los datos que acabamos de crear*/}
        <CustomersTable customers={customers} /> 
    </main> 
    );
}
