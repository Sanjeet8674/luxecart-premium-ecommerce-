import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const search = searchParams.get("search") || "";
    const categoryId = searchParams.get("categoryId") || "";
    const minPrice = parseFloat(searchParams.get("minPrice") || "0");
    const maxPrice = parseFloat(searchParams.get("maxPrice") || "9999999");
    const sort = searchParams.get("sort") || "newest";
    const inStock = searchParams.get("inStock") === "true";
    const isFeatured = searchParams.get("isFeatured") === "true";
    const isTrending = searchParams.get("isTrending") === "true";
    const isBestSeller = searchParams.get("isBestSeller") === "true";

    const where: Record<string, unknown> = {
      isActive: true,
      price: { gte: minPrice, lte: maxPrice },
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { brand: { contains: search, mode: "insensitive" } },
        { tags: { has: search } },
      ];
    }
    if (categoryId) where.categoryId = categoryId;
    if (inStock) where.stock = { gt: 0 };
    if (isFeatured) where.isFeatured = true;
    if (isTrending) where.isTrending = true;
    if (isBestSeller) where.isBestSeller = true;

    const orderBy: Record<string, string> = {
      newest: "createdAt:desc",
      price_asc: "price:asc",
      price_desc: "price:desc",
      popular: "reviewCount:desc",
    }[sort] ? {} : {};

    let orderByClause: Record<string, string> = { createdAt: "desc" };
    if (sort === "price_asc") orderByClause = { price: "asc" };
    else if (sort === "price_desc") orderByClause = { price: "desc" };
    else if (sort === "popular") orderByClause = { createdAt: "desc" };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy: orderByClause,
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          name: true,
          slug: true,
          price: true,
          discountPrice: true,
          discountPct: true,
          thumbnail: true,
          brand: true,
          stock: true,
          isFeatured: true,
          isTrending: true,
          isBestSeller: true,
          _count: { select: { reviews: true } },
        },
      }),
      prisma.product.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: products,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasMore: page * limit < total,
    });
  } catch (err) {
    console.error("[PRODUCTS_GET]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
