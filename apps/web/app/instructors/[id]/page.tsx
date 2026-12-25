export default async function InstructorPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params

    return <h1>Fahrlehrer Nr. {id}</h1>
}