import { Pencil } from "lucide-react";

type EditButtonProps = {
    onClick: () => void;
    title?: string;
};

export default function EditButton({ onClick, title = "Editar sección" }: EditButtonProps) {
    return (
        <button
            className="absolute top-3 right-3 bg-blue-100 hover:bg-blue-200 rounded-full p-2 transition-colors"
            onClick={onClick}
            title={title}
            type="button"
        >
            <Pencil className="w-5 h-5 text-blue-600" />
        </button>
    );
}