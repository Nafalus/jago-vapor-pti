import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Link } from "@inertiajs/react";
import { Products } from "@/types";
import { FormatRupiah } from "@arismun/format-rupiah";

interface Blog7Props {
  tagline: string;
  heading: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  posts: Products[];
}

const Blog7 = ({
  tagline,
  heading,
  description,
  buttonText,
  buttonUrl,
  posts,
}: Blog7Props) => {
  return (
    <section className="py-32">
      <div className="container mx-auto flex flex-col items-center gap-16 lg:px-16">
        <div className="text-center">
          <h2 className="mb-3 text-3xl font-semibold md:mb-4 md:text-4xl lg:mb-6 lg:max-w-3xl lg:text-5xl">
            {heading}
          </h2>
          <p className="mb-8 text-muted-foreground md:text-base lg:max-w-2xl lg:text-lg">
            {description}
          </p>
          <Button variant="link" className="w-full sm:w-auto" asChild>
            <a href={buttonUrl}>
              {buttonText}
              <ArrowRight className="ml-2 size-4" />
            </a>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {posts.map((product) => (
            <Card key={product.id} className="grid grid-rows-[auto_auto_1fr_auto] pt-0">
              <div className="w-full overflow-hidden rounded-t-xl">
                <Link
                  href={`/produk/${product.slug}`}
                  className="block"
                >
                  <img
                    src={`/storage/${product.image}`}
                    alt={product.name}
                    className="w-full h-52 object-cover object-center transition duration-300 hover:opacity-80"
                  />
                </Link>
              </div>

              <CardHeader>
                <h3 className="text-lg font-semibold hover:underline md:text-xl">
                  <Link href={`/produk/${product.slug}`}>{product.name}</Link>
                </h3>
                <p className="text-sm text-muted-foreground">
                  {product.category_product?.name}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-sm line-clamp-2">{product.description}</p>
                <p className="text-lg font-bold text-green-600 mt-2">
                  <FormatRupiah value={product.price} />
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild variant="link">
                  <Link href={`/produk/${product.slug}`} className="flex items-center">
                    Lihat Detail
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Blog7 };
