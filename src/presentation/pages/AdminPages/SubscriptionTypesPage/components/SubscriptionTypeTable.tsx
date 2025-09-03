import { SubscriptionTypeResponse } from "@/domain/subscription/Responses/SubscriptionTypeResponse";
import SubscriptionTypeRow from "./SubscriptionTypeRow";

interface Props {
	types: SubscriptionTypeResponse[];
	onEdit: (type: SubscriptionTypeResponse) => void;
}

export default function SubscriptionTypeTable({ types, onEdit }: Props) {
	return (
		<div className="bg-card shadow rounded-lg overflow-hidden">
			<table className="w-full border-collapse">
				<thead className="bg-primary text-white">
					<tr>
						<th className="px-4 py-2 text-left">Nombre</th>
						<th className="px-4 py-2 text-left">Precio</th>
						<th className="px-4 py-2 text-left">Descripción</th>
						<th className="px-4 py-2 text-left">Cantidad de Citas</th>
						<th className="px-4 py-2 text-left">Duración (días)</th>
						<th className="px-4 py-2 text-left">Estado</th>
						<th className="px-4 py-2 text-left">Acciones</th>
					</tr>
				</thead>
				<tbody>
					{types.map((t) => (
						<SubscriptionTypeRow
							key={t.id}
							type={t}
							onEdit={onEdit}
						/>
					))}
				</tbody>
			</table>
		</div>
	);
}
