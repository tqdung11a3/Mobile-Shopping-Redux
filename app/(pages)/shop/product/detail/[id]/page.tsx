import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";

export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const idNum = Number(params.id);
  if (!Number.isFinite(idNum)) notFound(); // id không hợp lệ

  return (
    <div className="pt-[40px] pb-[60px]">
      <div className="mx-auto max-w-[1200px] px-[16px]">
        {/* Chỉ truyền productId, để client tự fetch qua Redux */}
        <ProductDetailClient productId={idNum} />
      </div>
    </div>
  );
}
