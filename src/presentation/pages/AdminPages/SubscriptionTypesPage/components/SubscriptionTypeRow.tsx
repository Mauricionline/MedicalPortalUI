import { Pencil } from "lucide-react";
import { SubscriptionTypeResponse } from "@/domain/subscription/Responses/SubscriptionTypeResponse";

interface Props {
	type: SubscriptionTypeResponse;
	onEdit: (type: SubscriptionTypeResponse) => void;
}

export default function SubscriptionTypeRow({ type, onEdit }: Props) {
	return (
		<tr className="border-b last:border-none">
			<td className="px-4 py-2 text-text-primary">{type.name}</td>
			<td className="px-4 py-2 text-text-secondary">${type.price.toFixed(2)}</td>
			<td className="px-4 py-2 text-text-secondary">{type.description}</td>
			<td className="px-4 py-2 text-text-secondary">{type.numberOfAppointments}</td>
			<td className="px-4 py-2 text-text-secondary">{type.durationInDays}</td>
			<td className="px-4 py-2">
				<span
					className={`px-2 py-1 text-xs rounded-full ${type.status === "Activo"
						? "bg-success/20 text-success"
						: "bg-error/20 text-error"
						}`}
				>
					{type.status}
				</span>
			</td>
			<td className="px-4 py-2 flex gap-2">
				<button
					onClick={() => onEdit(type)}
					className="flex p-2 text-secondary hover:text-secondary-dark justify-center items-center gap-1 border border-secondary rounded hover:bg-secondary/10 transition"
				>
					<Pencil size={18} />
					<span>Editar </span>
				</button>
			</td>
		</tr>
	);
}
