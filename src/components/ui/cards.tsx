"use client";
import React from "react";
import Button from "./button";
import classNames from "classnames";
import { ShoppingBasket } from "lucide-react";
import { Prisma } from "@prisma/client";
import { addToCart } from "@/app/_actions/cart";
import Image from "next/image";
import Badge from "./badge";

type Props = {
  className?: string;
  item: {
    id: string;
    tags: string[];
    title: string;
    category: string;
    price: number;
    images: Prisma.JsonValue;
  };
};

const Cards = ({ className, item }: Props) => {
  if (item === undefined) return null;

  const imageUrl = (() => {
    try {
      return JSON.parse(item.images as string) as {
        id: string;
        name: string;
        url: string;
      }[];
    } catch {
      return [];
    }
  })();

  return (
    <div
      className={classNames("shadow-sm shadow-slate-800 rounded-md", className)}
    >
      <div className="h-[300px] bg-slate-800 rounded-md relative overflow-hidden">
        <Badge label={item.tags} />
        {imageUrl[0]?.url ? (
          <Image
            src={imageUrl[0].url}
            alt={item.title || "Product"}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
        <Button
          className="bg-red-600 absolute bottom-4 right-4 rounded-md"
          onClick={() => addToCart({ id: item.id, quantity: 1 })}
        >
          <ShoppingBasket />
        </Button>
      </div>
      <div className="flex items-center pt-4 cursor-pointer">
        <div className="text-[.9rem]">
          <p>{item?.title}</p>
          <span>${item?.price}</span>
        </div>
      </div>
    </div>
  );
};

export default Cards;
