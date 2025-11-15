const Chatpages = async ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  const { id } = await params
  return (
    <div className='text-center text-2xl py-3'>Dynamic ID working example: {id}</div>
  )
}

export default Chatpages;