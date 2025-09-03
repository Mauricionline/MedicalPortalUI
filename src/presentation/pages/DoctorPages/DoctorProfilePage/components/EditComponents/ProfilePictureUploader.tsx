import { AppSettings } from "@/shared/AppSettings";
import { useEffect, useRef, useState } from "react";
import EditButton from "../EditButton"; // Asegúrate de que la ruta sea correcta

type Props = {
	imageUrl?: string;
	onUploadSuccess: (url: string) => void;
};

export default function ProfilePictureUploader({ imageUrl, onUploadSuccess }: Props) {
	const [preview, setPreview] = useState(imageUrl || "");
	const widgetRef = useRef<any>(null);

	useEffect(() => {
		if (window.cloudinary) {
			widgetRef.current = window.cloudinary.createUploadWidget(
				{
					cloudName: AppSettings.cloudName,
					uploadPreset: AppSettings.uploadPreset,
					folder: AppSettings.folderImages,
					sources: ["local"],
					cropping: true,
					multiple: false,
					maxFileSize: 5000000,
					clientAllowedFormats: ["jpg", "jpeg", "png"],
				},
				(error: any, result: any) => {
					if (!error && result.event === "success") {
						setPreview(result.info.secure_url);
						onUploadSuccess(result.info.secure_url);
					}
				}
			);
		}
	}, []);

	const openWidget = () => {
		widgetRef.current && widgetRef.current.open();
	};

	return (
		<div className="flex flex-col items-center gap-4 relative">
			<div className="w-44 h-44 overflow-hidden border border-gray-300 relative">
				{preview ? (
					<img src={preview} alt="Profile" className="object-cover w-full h-full" />
				) : (
					<img src="/default-profile.png" alt="Default" className="object-cover w-full h-full" />
				)}
				<EditButton onClick={openWidget} title="Cambiar imagen" />
			</div>
		</div>
	);
}
