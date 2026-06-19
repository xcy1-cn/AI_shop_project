import type { ProductDetail, ProductCommentsData } from "@/types/product";
import type { AiNormalizedDetailPayload } from "@/types/ai";

export function buildAiBaseDetailPayload(
  product: ProductDetail | null,
  comments: ProductCommentsData | null,
): AiNormalizedDetailPayload {
  return {
    product: product
      ? {
          id: product.id,
          title: product.title,
          desc: product.desc,
          price: Number(product.price || 0),
          originPrice: Number(product.originPrice || 0),
          sales: Number(product.sales || 0),
          stock: Number(product.stock || 0),
          cover: Array.isArray(product.cover) ? product.cover : [],
          serviceList: Array.isArray(product.serviceList)
            ? product.serviceList
            : [],
          detailImages: Array.isArray(product.detailImages)
            ? product.detailImages
            : [],
        }
      : null,

    commentsTotal: Number(comments?.total || 0),

    comments: Array.isArray(comments?.list)
      ? comments!.list.map((item) => ({
          id: Number(item.id || 0),
          username: String(item.username || "匿名用户"),
          content: String(item.content || ""),
          star: Number(item.star || 0),
          createTime: String(item.createTime || ""),
          avatar: String(item.avatar || ""),
        }))
      : [],
  };
}
