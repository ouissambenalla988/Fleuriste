import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/data";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group flex flex-col items-center gap-3"
    >
      <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-border bg-secondary transition-all group-hover:border-primary group-hover:shadow-lg sm:h-28 sm:w-28">
        <Image
          src={category.image || "/placeholder.svg"}
          alt={category.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <span className="text-center text-sm font-medium text-foreground transition-colors group-hover:text-primary">
        {category.name}
      </span>
    </Link>
  );
}
