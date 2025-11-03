import ImageDetails from '@/src/app/components/ImageDetails';
import Modal from '@/src/app/components/Modal';

export default async function ModalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Modal>
      <ImageDetails id={id} />
    </Modal>
  );
}
