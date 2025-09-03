import { Doctor } from "../DoctorProfilePage"

type Props = {
    doctor: Doctor
}
export const DoctorAbout = ({ doctor }: Props) => {
    return (
        <>
            <h2 className="text-xl font-semibold mb-4">Sobre mí</h2>
            <p className="text-gray-700">{doctor.about}</p>
        </>
    )
}
