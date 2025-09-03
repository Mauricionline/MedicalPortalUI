import CreateDoctorForm from "./components/CreateDoctorForm";

export default function CreateDoctorPage() {
	return (
		<div className="max-w-2xl mx-auto py-10">
            <h1 className="text-3xl font-bold mb-6 text-blue-700">Registrar nuevo médico</h1>
			<CreateDoctorForm />
		</div>
	)
}
